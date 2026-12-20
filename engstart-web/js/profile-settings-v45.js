/* EngStart Profile & Settings Page v45 (isolated module) */
(function () {
  'use strict';

  const PRESET_AVATARS = ['🐻', '🦊', '🐼', '🐱', '🦁', '🦉'];
  const DEFAULT_SETTINGS = {
    handle: '',
    inviteCode: '',
    dailyMinutes: 30,
    targetGoal: 'Hoàn thành B1',
    cert: 'none',
    level: 'A2',
    accent: 'uk',
    zhAccent: 'cn',
    theme: 'light',
    motion: 'full',
    typingSound: true,
    sfx: true,
    allowAi: true,
    feedMode: 'id',
    hideLeaderboard: false,
    hideOnline: false
  };

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function randomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let out = '';
    for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function sanitizeHandle(raw) {
    return String(raw || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 20);
  }

  function getSettings() {
    if (typeof state === 'undefined' || !state) return { ...DEFAULT_SETTINGS };
    if (!state.settings || typeof state.settings !== 'object') state.settings = {};
    const s = Object.assign({}, DEFAULT_SETTINGS, state.settings);
    if (!s.handle) {
      const emailPrefix = (typeof currentAuthUser !== 'undefined' && currentAuthUser && currentAuthUser.email)
        ? currentAuthUser.email.split('@')[0]
        : 'nguyenthanh';
      s.handle = sanitizeHandle(emailPrefix) || 'hocvien';
    }
    if (!s.inviteCode) s.inviteCode = randomCode();
    state.settings = s;
    return s;
  }

  function applyAppearance(settings) {
    const s = settings || getSettings();
    const root = document.documentElement;
    if (!root) return;
    let isDark = s.theme === 'dark';
    if (s.theme === 'system' && window.matchMedia) {
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    root.classList.toggle('nt-dark', isDark);
    root.classList.toggle('nt-reduce-motion', s.motion === 'reduced');
    if (typeof ui !== 'undefined' && ui) {
      ui.ipaAccent = s.accent === 'us' ? 'en-US' : 'en-GB';
    }
  }

  function persist(silentToast) {
    applyAppearance();
    if (typeof saveState === 'function') saveState();
    if (typeof updateHeader === 'function') updateHeader();
    if (silentToast && typeof showToast === 'function') showToast(silentToast);
  }

  let sample = null;
  function stopSample() {
    if (sample) {
      sample.pause();
      sample.removeAttribute('src');
      sample = null;
      window.speechSynthesis?.cancel();
    }
  }
  function playAccentSample(accent) {
    stopSample();
    let lang = 'en-GB', sampleText = 'tomato';
    if (accent === 'us') { lang = 'en-US'; sampleText = 'tomato'; }
    else if (accent === 'cn') { lang = 'zh-CN'; sampleText = '你好，很高兴认识你'; }
    else if (accent === 'tw') { lang = 'zh-TW'; sampleText = '你好，很高興認識你'; }
    const url = '/api/tts?lang=' + encodeURIComponent(lang) + '&text=' + encodeURIComponent(sampleText);
    try {
      const a = sample = new Audio(url);
      a.play().catch(() => {
        if (a !== sample) return;
        if (window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined') {
          const u = new SpeechSynthesisUtterance(sampleText);
          u.lang = lang;
          window.speechSynthesis.speak(u);
        }
      });
    } catch (e) {}
  }

  function exportBackup() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'nguyen-thanh-tien-do-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (typeof showToast === 'function') showToast('Đã tải file sao lưu tiến độ!');
    } catch (e) {
      if (typeof showToast === 'function') showToast('Không thể xuất file lúc này.');
    }
  }

  function render() {
    const container = document.getElementById('page-settings');
    if (!container) return;

    const s = getSettings();
    const prof = (state && state.profile) || {};
    const meta = (typeof currentAuthUser !== 'undefined' && currentAuthUser && currentAuthUser.user_metadata) || {};
    const email = (typeof currentAuthUser !== 'undefined' && currentAuthUser && currentAuthUser.email) || '';
    const displayName = (prof.name && prof.name.trim()) || meta.full_name || meta.name || (email ? email.split('@')[0] : 'Nguyễn Thành');
    const customAvatar = prof.customAvatar || '';
    const emojiAvatar = prof.emojiAvatar || (!meta.avatar_url && !customAvatar ? '🦉' : '');
    const googleAvatar = meta.avatar_url || '';
    const inviteUrl = `${window.location.origin}/?invite=@${s.handle}&m=${s.inviteCode}`;
    const isSignedIn = Boolean(typeof currentAuthUser !== 'undefined' && currentAuthUser);
    const syncText = (typeof cloudSyncStatus !== 'undefined' && cloudSyncStatus === 'synced')
      ? '✓ Đã đồng bộ đám mây'
      : (typeof cloudSyncStatus !== 'undefined' && cloudSyncStatus === 'saving'
          ? '↻ Đang đồng bộ lên mây...'
          : (typeof cloudSyncStatus !== 'undefined' && cloudSyncStatus === 'error'
              ? '✕ Lỗi đồng bộ (kiểm tra mạng/Supabase)'
              : '✓ Sẵn sàng đồng bộ'));

    let avatarHtml = '';
    if (customAvatar) {
      avatarHtml = `<img src="${esc(customAvatar)}" alt="${esc(displayName)}" class="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm shrink-0" />`;
    } else if (emojiAvatar) {
      avatarHtml = `<div class="w-14 h-14 rounded-full bg-amber-100 border-2 border-white shadow-sm flex items-center justify-center text-3xl shrink-0">${esc(emojiAvatar)}</div>`;
    } else if (googleAvatar) {
      avatarHtml = `<img src="${esc(googleAvatar)}" alt="${esc(displayName)}" class="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm shrink-0" />`;
    } else {
      avatarHtml = `<div class="w-14 h-14 rounded-full bg-emerald-700 text-white border-2 border-white shadow-sm flex items-center justify-center text-xl font-black shrink-0">${esc(displayName.charAt(0).toUpperCase())}</div>`;
    }

    const frame = window.EngStartEngagement?.appearance?.().frame_id || 'none';
    avatarHtml = `<div class="nt-profile-frame eg57-frame-${frame}">${avatarHtml}</div>`;
    const levels = [
      { code: 'A1', label: 'Người mới – gần như chưa biết gì' },
      { code: 'A2', label: 'Biết một số từ & câu đơn giản' },
      { code: 'B1', label: 'Đã có thể giao tiếp, trò chuyện cơ bản' },
      { code: 'B2', label: 'Khá tự tin, hiểu nội dung phức tạp hơn' },
      { code: 'C1', label: 'Thành thạo, trôi chảy và linh hoạt' }
    ];

    container.innerHTML = `
      <div class="space-y-5">
        <header class="ps45-head">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="ps45-title">
              <span>⚙️</span>
              <span>Cài đặt.</span>
            </div>
            <button type="button" data-ps="back" class="ps45-btn">← Quay lại học</button>
          </div>
          <nav class="ps45-tabs" aria-label="Mục cài đặt">
            <button type="button" class="ps45-tab is-active" data-ps-jump="ps-profile">Hồ sơ</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-friends">Bạn bè</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-level">Trình độ</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-goal">Mục tiêu</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-voice">Giọng</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-theme">Giao diện</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-privacy">Quyền riêng tư</button>
            <button type="button" class="ps45-tab" data-ps-jump="ps-account">Tài khoản</button>
          </nav>
        </header>

        <div class="ps45-grid">
          <!-- LEFT COLUMN -->
          <div class="ps45-col">
            <!-- HỒ SƠ -->
            <section id="ps-profile" class="ps45-card ps45-grid-bg ps45-pink space-y-3">
              <div class="ps45-card-title"><h3>👤 Hồ sơ.</h3></div>
              <div class="flex flex-col sm:flex-row items-start gap-3.5">
                <div class="flex flex-row sm:flex-col items-center gap-2 shrink-0">
                  ${avatarHtml}
                  <div class="flex items-center gap-1.5">
                    <label for="ps45-avatar-file" class="ps45-btn" style="padding:5px 10px;font-size:11px;">📷 Đổi ảnh</label>
                    <input type="file" id="ps45-avatar-file" accept="image/*" class="hidden" />
                    ${customAvatar ? `<button type="button" data-ps="clear-avatar" class="ps45-btn" style="padding:5px 8px;font-size:11px;">✕</button>` : ''}
                  </div>
                </div>
                <div class="w-full sm:flex-1 min-w-0 space-y-2">
                  <label class="ps45-label" for="ps45-name">Tên hiển thị</label>
                  <div class="flex items-center gap-2 min-w-0">
                    <div class="ps45-input-box flex-1 min-w-0">
                      <input type="text" id="ps45-name" value="${esc(displayName)}" maxlength="40" placeholder="Nhập tên hiển thị của bạn" />
                    </div>
                    <button type="button" data-ps="save-name" class="ps45-btn shrink-0" style="background:#1F2937;color:#FFF;border-color:#1F2937;">Lưu</button>
                  </div>
                  <div>
                    <span class="ps45-label" style="margin-bottom:4px;">Hoặc chọn linh vật đại diện:</span>
                    <div class="ps45-avatar-presets">
                      ${(window.EngStartEngagement?.availableMascots?.() || PRESET_AVATARS).map(em => `
                        <button type="button" data-ps="preset-avatar" data-val="${em}" class="ps45-preset-btn ${!customAvatar && emojiAvatar === em ? 'is-active' : ''}" title="Chọn ${em}">${em}</button>
                      `).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- BẠN BÈ -->
            <section id="ps-friends" class="ps45-card ps45-grid-bg ps45-peach space-y-3.5">
              <div class="ps45-card-title"><h3>👥 Bạn bè.</h3></div>
              <div>
                <label class="ps45-label" for="ps45-handle">ID của bạn</label>
                <div class="ps45-input-box">
                  <span class="text-slate-400 font-extrabold text-sm">@</span>
                  <input type="text" id="ps45-handle" value="${esc(s.handle)}" maxlength="20" placeholder="nguyenthanh" />
                  <span id="ps45-handle-len" class="text-[11px] font-bold text-slate-400 shrink-0">${s.handle.length}/20</span>
                </div>
                <p class="text-[11px] text-slate-500 mt-1">3–20 ký tự: a–z, số, dấu chấm, gạch dưới.</p>
              </div>
              <div>
                <span class="ps45-label">Link mời kết bạn</span>
                <div class="ps45-input-box" style="background:rgba(255,255,255,.72);">
                  <span class="text-xs font-mono font-semibold text-slate-700 truncate flex-1" id="ps45-invite-text">${esc(inviteUrl)}</span>
                </div>
                <div class="flex flex-wrap items-center gap-2 mt-2">
                  <button type="button" data-ps="copy-invite" class="ps45-btn">📋 Sao chép</button>
                  <button type="button" data-ps="regen-invite" class="ps45-btn">↻ Tạo link mới</button>
                </div>
                <p class="text-[11px] text-slate-500 mt-1.5">Gửi link này cho bạn bè hoặc học sinh để cùng vào học.</p>
              </div>
            </section>

            <!-- TRÌNH ĐỘ -->
            <section id="ps-level" class="ps45-card ps45-sand space-y-3.5">
              <div class="ps45-card-title">
                <h3>🔑 Trình độ.</h3>
                <span class="text-[11px] font-semibold text-slate-500">Gợi ý lộ trình phù hợp</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold text-slate-600 mr-1">Chứng chỉ</span>
                ${[
                  ['ielts', 'IELTS'],
                  ['toeic', 'TOEIC'],
                  ['hsk', 'HSK (Trung)'],
                  ['none', 'Chưa rõ / Chỉ muốn học']
                ].map(([k, lbl]) => `
                  <button type="button" data-ps="cert" data-val="${k}" class="ps45-btn" style="${s.cert === k ? 'background:#8B6528;color:#FFF;border-color:#8B6528;' : ''}">${lbl}</button>
                `).join('')}
              </div>
              <div>
                <span class="ps45-label">Trình độ hiện tại</span>
                <div class="ps45-level-grid">
                  ${levels.map(lv => `
                    <button type="button" data-ps="level" data-val="${lv.code}" class="ps45-level-opt ${s.level === lv.code ? 'is-active' : ''}">
                      <span class="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${s.level === lv.code ? 'border-white' : 'border-slate-300'}">${s.level === lv.code ? '●' : ''}</span>
                      <span class="flex-1">${lv.label}</span>
                      <span class="px-1.5 py-0.5 rounded bg-black/10 text-[10px] font-black">${lv.code}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </section>
          </div>

          <!-- RIGHT COLUMN -->
          <div class="ps45-col">
            <!-- MỤC TIÊU -->
            <section id="ps-goal" class="ps45-card ps45-grid-bg ps45-apricot space-y-3.5">
              <div class="ps45-card-title"><h3>🚩 Mục tiêu.</h3></div>
              <div>
                <span class="ps45-label">Mỗi ngày</span>
                <div class="ps45-seg ps45-seg-4">
                  ${[
                    [30, '30 phút'],
                    [45, '45 phút'],
                    [60, '1 giờ'],
                    [180, '3 giờ']
                  ].map(([mins, lbl]) => `
                    <button type="button" data-ps="daily-min" data-val="${mins}" class="ps45-seg-btn ${Number(s.dailyMinutes) === mins ? 'is-orange' : ''}">${lbl}</button>
                  `).join('')}
                </div>
              </div>
              <div class="ps45-row">
                <div>
                  <div class="text-[11px] font-semibold text-slate-500">Cấp muốn đạt</div>
                  <div class="text-sm font-extrabold text-slate-900">${esc(s.targetGoal)}</div>
                </div>
                <select id="ps45-target-goal" class="px-3 py-1.5 rounded-xl border border-amber-200 bg-white text-xs font-bold text-slate-700 outline-none">
                  ${['Hoàn thành A1', 'Hoàn thành A2', 'Hoàn thành B1', 'Hoàn thành B2', 'Hoàn thành HSK 1–2', 'Hoàn thành HSK 3'].map(g => `
                    <option value="${g}" ${s.targetGoal === g ? 'selected' : ''}>${g}</option>
                  `).join('')}
                </select>
              </div>
            </section>

            <!-- GIỌNG ĐỌC ANH & TRUNG -->
            <section id="ps-voice" class="ps45-card ps45-grid-bg ps45-sky space-y-3.5">
              <div class="ps45-card-title"><h3>🔊 Giọng đọc (Anh &amp; Trung).</h3></div>
              <div class="space-y-2">
                <span class="ps45-label" style="margin-bottom:2px;">🇬🇧 Tiếng Anh (đổi giọng đọc &amp; phiên âm IPA)</span>
                <div class="ps45-accent-grid">
                  <div role="button" tabindex="0" data-ps="accent" data-val="uk" class="ps45-accent-card ${s.accent === 'uk' ? 'is-active' : ''}">
                    <div>
                      <div class="text-sm font-extrabold">Anh–Anh <span class="text-[11px] font-semibold opacity-80">Mặc định</span></div>
                      <div class="text-xs font-mono opacity-85 mt-0.5">tomato /təˈmɑːtəʊ/</div>
                    </div>
                    <button type="button" data-ps="sample-accent" data-val="uk" class="w-8 h-8 rounded-full flex items-center justify-center bg-black/10 hover:bg-black/20 shrink-0" title="Nghe thử Anh–Anh">🔊</button>
                  </div>
                  <div role="button" tabindex="0" data-ps="accent" data-val="us" class="ps45-accent-card ${s.accent === 'us' ? 'is-active' : ''}">
                    <div>
                      <div class="text-sm font-extrabold">Anh–Mỹ <span class="text-[11px] font-semibold opacity-80">Giọng Mỹ</span></div>
                      <div class="text-xs font-mono opacity-85 mt-0.5">tomato /təˈmeɪtoʊ/</div>
                    </div>
                    <button type="button" data-ps="sample-accent" data-val="us" class="w-8 h-8 rounded-full flex items-center justify-center bg-black/10 hover:bg-black/20 shrink-0" title="Nghe thử Anh–Mỹ">🔊</button>
                  </div>
                </div>
              </div>
              <div class="space-y-2 pt-1 border-t border-sky-200/70">
                <span class="ps45-label" style="margin-bottom:2px;">🇨🇳 Tiếng Trung (giọng đọc Phổ thông)</span>
                <div class="ps45-accent-grid">
                  <div role="button" tabindex="0" data-ps="zh-accent" data-val="cn" class="ps45-accent-card ${s.zhAccent !== 'tw' ? 'is-active' : ''}">
                    <div>
                      <div class="text-sm font-extrabold">Phổ thông <span class="text-[11px] font-semibold opacity-80">Đại lục</span></div>
                      <div class="text-xs font-mono opacity-85 mt-0.5">你好 nǐ hǎo · zh-CN</div>
                    </div>
                    <button type="button" data-ps="sample-accent" data-val="cn" class="w-8 h-8 rounded-full flex items-center justify-center bg-black/10 hover:bg-black/20 shrink-0" title="Nghe thử Phổ thông Đại lục">🔊</button>
                  </div>
                  <div role="button" tabindex="0" data-ps="zh-accent" data-val="tw" class="ps45-accent-card ${s.zhAccent === 'tw' ? 'is-active' : ''}">
                    <div>
                      <div class="text-sm font-extrabold">Phổ thông <span class="text-[11px] font-semibold opacity-80">Đài Loan</span></div>
                      <div class="text-xs font-mono opacity-85 mt-0.5">你好 nǐ hǎo · zh-TW</div>
                    </div>
                    <button type="button" data-ps="sample-accent" data-val="tw" class="w-8 h-8 rounded-full flex items-center justify-center bg-black/10 hover:bg-black/20 shrink-0" title="Nghe thử Phổ thông Đài Loan">🔊</button>
                  </div>
                </div>
              </div>
            </section>

            <!-- GIAO DIỆN -->
            <section id="ps-theme" class="ps45-card ps45-grid-bg ps45-mint space-y-3">
              <div class="ps45-card-title"><h3>🌙 Giao diện.</h3></div>
              <div class="space-y-2.5">
                <div class="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                  <span class="text-xs font-extrabold text-slate-700">Chế độ</span>
                  <div class="ps45-seg ps45-seg-3">
                    <button type="button" data-ps="theme" data-val="light" class="ps45-seg-btn ${s.theme === 'light' ? 'is-green' : ''}">☀️ Sáng</button>
                    <button type="button" data-ps="theme" data-val="dark" class="ps45-seg-btn ${s.theme === 'dark' ? 'is-green' : ''}">🌙 Tối</button>
                    <button type="button" data-ps="theme" data-val="system" class="ps45-seg-btn ${s.theme === 'system' ? 'is-green' : ''}">💻 Hệ thống</button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                  <span class="text-xs font-extrabold text-slate-700">Chuyển động</span>
                  <div class="ps45-seg ps45-seg-2">
                    <button type="button" data-ps="motion" data-val="full" class="ps45-seg-btn ${s.motion === 'full' ? 'is-green' : ''}">Đầy đủ</button>
                    <button type="button" data-ps="motion" data-val="reduced" class="ps45-seg-btn ${s.motion === 'reduced' ? 'is-green' : ''}">Giảm</button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                  <span class="text-xs font-extrabold text-slate-700">Âm gõ phím</span>
                  <div class="ps45-seg ps45-seg-2">
                    <button type="button" data-ps="typing-sound" data-val="on" class="ps45-seg-btn ${s.typingSound ? 'is-green' : ''}">Bật</button>
                    <button type="button" data-ps="typing-sound" data-val="off" class="ps45-seg-btn ${!s.typingSound ? 'is-green' : ''}">Tắt</button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-[110px_1fr] items-center gap-2">
                  <span class="text-xs font-extrabold text-slate-700">Âm thanh game</span>
                  <div class="ps45-seg ps45-seg-2">
                    <button type="button" data-ps="sfx" data-val="on" class="ps45-seg-btn ${s.sfx !== false ? 'is-green' : ''}">Bật</button>
                    <button type="button" data-ps="sfx" data-val="off" class="ps45-seg-btn ${s.sfx === false ? 'is-green' : ''}">Tắt</button>
                  </div>
                </div>
              </div>
            </section>

            <!-- QUYỀN RIÊNG TƯ -->
            <section id="ps-privacy" class="ps45-card ps45-beige space-y-2.5">
              <div class="ps45-card-title"><h3>🛡️ Quyền riêng tư.</h3></div>
              <div class="ps45-row">
                <div>
                  <div class="text-xs font-extrabold text-slate-800">Gửi nội dung cho AI</div>
                  <div class="text-[11px] text-slate-500">${s.allowAi ? 'Đã đồng ý dùng Gia sư AI & dịch phụ đề' : 'Đã tắt gửi nội dung cho AI'}</div>
                </div>
                <button type="button" role="switch" aria-checked="${s.allowAi}" data-ps="toggle" data-val="allowAi" class="ps45-switch"></button>
              </div>
              <div class="space-y-1.5 pt-1">
                <span class="ps45-label">Hiển thị trên bảng xếp hạng</span>
                <div class="ps45-seg ps45-seg-3">
                  <button type="button" data-ps="feed-mode" data-val="none" class="ps45-seg-btn ${s.feedMode === 'none' ? 'is-brown' : ''}">Không đưa lên</button>
                  <button type="button" data-ps="feed-mode" data-val="anon" class="ps45-seg-btn ${s.feedMode === 'anon' ? 'is-brown' : ''}">Ẩn danh</button>
                  <button type="button" data-ps="feed-mode" data-val="id" class="ps45-seg-btn ${s.feedMode === 'id' ? 'is-brown' : ''}">Hiện @ID</button>
                </div>
              </div>
              <div class="ps45-row">
                <div>
                  <div class="text-xs font-extrabold text-slate-800">Ẩn tôi khỏi bảng xếp hạng</div>
                  <div class="text-[11px] text-slate-500">Điểm đua tốc độ 60s chỉ lưu trên máy, không gửi lên bảng xếp hạng công khai.</div>
                </div>
                <button type="button" role="switch" aria-checked="${s.hideLeaderboard}" data-ps="toggle" data-val="hideLeaderboard" class="ps45-switch"></button>
              </div>
              <div class="ps45-row">
                <div class="text-xs font-extrabold text-slate-800">Sao lưu dữ liệu học (JSON)</div>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-ps="export-json" class="ps45-btn">⬇ Tải xuống</button>
                  <label for="ps45-import-file" class="ps45-btn">⬆ Nhập file</label>
                  <input type="file" id="ps45-import-file" accept=".json" class="hidden" />
                </div>
              </div>
              ${isSignedIn ? `
                <div class="ps45-row">
                  <div>
                    <div class="text-xs font-extrabold text-slate-800">Đồng bộ đám mây</div>
                    <div id="ps45-sync-status" class="text-[11px] text-emerald-700 font-semibold">${syncText}</div>
                  </div>
                  <button type="button" data-ps="cloud-sync" class="ps45-btn">↻ Đồng bộ ngay</button>
                </div>
              ` : ''}
            </section>

            <!-- TÀI KHOẢN -->
            <section id="ps-account" class="ps45-card ps45-ivory space-y-3">
              <div class="ps45-card-title"><h3>🚪 Tài khoản.</h3></div>
              <div class="ps45-row">
                <div class="min-w-0">
                  <div class="text-sm font-extrabold text-slate-900 truncate">${esc(email || displayName)}</div>
                  <div class="text-[11px] text-slate-500">${isSignedIn ? 'Đang đăng nhập và lưu tiến độ tự động' : 'Đang học ở chế độ lưu trên máy này'}</div>
                </div>
                ${isSignedIn
                  ? `<button type="button" data-ps="signout" class="ps45-btn">→ Đăng xuất</button>`
                  : `<button type="button" data-ps="signin-google" class="ps45-btn" style="background:#1F2937;color:#FFF;border-color:#1F2937;">Đăng nhập Google</button>`
                }
              </div>
              <div class="p-3.5 rounded-2xl border border-rose-200 bg-rose-50/60 space-y-2.5">
                <div class="text-xs font-semibold text-rose-700">Xoá vĩnh viễn mọi dữ liệu học trên tài khoản này. Không thể hoàn tác.</div>
                <button type="button" data-ps="reset-all" class="ps45-btn ps45-btn-danger">🗑 Đặt lại toàn bộ tiến độ</button>
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents() {
    const container = document.getElementById('page-settings');
    if (!container || container.dataset.psBound) return;
    container.dataset.psBound = '1';

    container.addEventListener('click', e => {
      const jump = e.target.closest('[data-ps-jump]');
      if (jump) {
        container.querySelectorAll('.ps45-tab').forEach(b => b.classList.toggle('is-active', b === jump));
        const target = document.getElementById(jump.dataset.psJump);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const sampleBtn = e.target.closest('[data-ps="sample-accent"]');
      if (sampleBtn) {
        e.stopPropagation();
        playAccentSample(sampleBtn.dataset.val);
        return;
      }

      const btn = e.target.closest('[data-ps]');
      if (!btn) return;
      const act = btn.dataset.ps;
      const val = btn.dataset.val;
      const s = getSettings();

      const field = { 'daily-min':'dailyMinutes', 'regen-invite':'inviteCode','zh-accent':'zhAccent',
        'typing-sound':'typingSound','feed-mode':'feedMode',toggle:val }[act] || act;
      if (['save-name','preset-avatar','clear-avatar'].includes(act)) touchProgress('profile');
      else if (Object.hasOwn(DEFAULT_SETTINGS,field)) touchProgress('settings/' + field);
      if (act === 'back') {
        if (typeof showMainPage === 'function') showMainPage('home');
        return;
      }
      if (act === 'save-name') {
        const inp = document.getElementById('ps45-name');
        const name = (inp && inp.value || '').trim();
        state.profile = state.profile || {};
        state.profile.name = name;
        persist('Đã lưu tên hiển thị!');
        render();
        return;
      }
      if (act === 'preset-avatar') {
        state.profile = state.profile || {};
        state.profile.customAvatar = '';
        state.profile.emojiAvatar = val;
        persist('Đã đổi ảnh đại diện!');
        render();
        return;
      }
      if (act === 'clear-avatar') {
        state.profile = state.profile || {};
        state.profile.customAvatar = '';
        persist('Đã xóa ảnh riêng.');
        render();
        return;
      }
      if (act === 'copy-invite') {
        const txt = document.getElementById('ps45-invite-text')?.textContent || '';
        if (navigator.clipboard && txt) {
          navigator.clipboard.writeText(txt).then(() => {
            if (typeof showToast === 'function') showToast('Đã sao chép link mời kết bạn!');
          }).catch(() => {});
        }
        return;
      }
      if (act === 'regen-invite') {
        s.inviteCode = randomCode();
        persist('Đã tạo link mời mới!');
        render();
        return;
      }
      if (act === 'cert') { s.cert = val; persist(); render(); return; }
      if (act === 'level') { s.level = val; persist('Đã cập nhật trình độ ' + val); render(); return; }
      if (act === 'daily-min') {
        s.dailyMinutes = Number(val) || 30;
        if (state) state.dailyGoalXp = Math.max(20, Math.round(s.dailyMinutes * 1.5));
        persist('Đã lưu mục tiêu ' + (s.dailyMinutes >= 60 ? (s.dailyMinutes / 60) + ' giờ/ngày' : s.dailyMinutes + ' phút/ngày') + ' (' + (state ? state.dailyGoalXp : 45) + ' XP)');
        render();
        return;
      }
      if (act === 'accent') {
        s.accent = val === 'us' ? 'us' : 'uk';
        persist('Đã chọn giọng ' + (s.accent === 'us' ? 'Anh–Mỹ' : 'Anh–Anh'));
        render();
        return;
      }
      if (act === 'zh-accent') {
        s.zhAccent = val === 'tw' ? 'tw' : 'cn';
        persist('Đã chọn giọng tiếng Trung: ' + (s.zhAccent === 'tw' ? 'Đài Loan (zh-TW)' : 'Phổ thông Đại lục (zh-CN)'));
        render();
        return;
      }
      if (act === 'theme') { s.theme = val; persist(); render(); return; }
      if (act === 'motion') { s.motion = val; persist(); render(); return; }
      if (act === 'typing-sound') { s.typingSound = val === 'on'; persist(); render(); return; }
      if (act === 'sfx') {
        s.sfx = val === 'on';
        persist(s.sfx ? 'Đã bật âm thanh hiệu ứng & combo!' : 'Đã tắt âm thanh hiệu ứng game.');
        if (s.sfx) window.EngStartEngagement?.playCorrect?.(2);
        render();
        return;
      }
      if (act === 'feed-mode') { s.feedMode = val; persist(); render(); return; }
      if (act === 'toggle') {
        s[val] = !s[val];
        persist();
        render();
        return;
      }
      if (act === 'export-json') { exportBackup(); return; }
      if (act === 'cloud-sync') {
        if (typeof window.syncProgressWithCloud === 'function') window.syncProgressWithCloud(false);
        else if (typeof pushProgressToCloud === 'function') pushProgressToCloud(false);
        return;
      }
      if (act === 'signout') {
        if (typeof signOutGoogle === 'function') signOutGoogle();
        return;
      }
      if (act === 'signin-google') {
        if (typeof signInWithGoogle === 'function') signInWithGoogle();
        return;
      }
      if (act === 'reset-all') {
        const m = document.getElementById('reset-modal');
        if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
        return;
      }
    });

    container.addEventListener('change', e => {
      if (e.target.id === 'ps45-target-goal') {
        const s = getSettings();
        touchProgress('settings/targetGoal');
        s.targetGoal = e.target.value;
        persist('Đã cập nhật mục tiêu: ' + s.targetGoal);
        render();
        return;
      }
      if (e.target.id === 'ps45-avatar-file') {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const epoch = accountEpoch;
        const reader = new FileReader();
        reader.onload = ev => {
          const img = new Image();
          img.onload = () => {
            if (epoch !== accountEpoch) return;
            const canvas = document.createElement('canvas');
            const size = 180;
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            if (!ctx || !img.width || !img.height) return;
            const minSide = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, size, size);
            state.profile = state.profile || {};
            touchProgress('profile');
            state.profile.customAvatar = canvas.toDataURL('image/jpeg', 0.82);
            state.profile.emojiAvatar = '';
            persist('Đã cập nhật ảnh đại diện!');
            render();
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
        return;
      }
      if (e.target.id === 'ps45-import-file') {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const epoch = accountEpoch;
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
            if (epoch !== accountEpoch || Array.isArray(parsed)) return;
            const resetAt = state.resetAt || 0;
            Object.assign(state, parsed, { resetAt });
            state.notebook = notebookText(state.notebook);
            persist('Đã khôi phục tiến độ từ file JSON!');
            render();
          } catch (err) {
            if (typeof showToast === 'function') showToast('File JSON không hợp lệ.');
          }
        };
        reader.readAsText(file);
      }
    });

    container.addEventListener('input', e => {
      if (e.target.id === 'ps45-handle') {
        const clean = sanitizeHandle(e.target.value);
        if (clean !== e.target.value) e.target.value = clean;
        const s = getSettings();
        touchProgress('settings/handle');
        s.handle = clean || 'hocvien';
        const lenEl = document.getElementById('ps45-handle-len');
        if (lenEl) lenEl.textContent = clean.length + '/20';
        const invEl = document.getElementById('ps45-invite-text');
        if (invEl) invEl.textContent = `${window.location.origin}/?invite=@${s.handle}&m=${s.inviteCode}`;
        if (typeof saveState === 'function') saveState();
      }
    });
  }

  window.EngStartProfileSettings = {
    render() {
      applyAppearance();
      render();
      bindEvents();
    },
    applyAppearance, stopSample,
    syncStatus(status) {
      const desc = document.getElementById('ps45-sync-status');
      if (desc) desc.textContent = ({ saving:'Đang đồng bộ…', synced:'✓ Đã đồng bộ đám mây',
        error:'Chưa đồng bộ được. Kiểm tra kết nối mạng.' })[status] || 'Đã lưu trên máy';
    }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => applyAppearance(), { once: true });
  } else {
    applyAppearance();
  }
})();
