/* EngStart Sentence Translator v49 — wraps Dictionary page with 2 tabs: Tra từ điển | Dịch câu chuẩn */
(function () {
  'use strict';

  const DIRS = [
    { id: 'vi-en', label: '🇻🇳 Việt → 🇬🇧 Anh', placeholder: 'Nhập câu tiếng Việt cần dịch sang tiếng Anh chuẩn...', samples: ['Tôi xin lỗi vì đến muộn.', 'Cho tôi một ít nước được không?', 'Hôm nay bạn có rảnh không?', 'Cảm ơn bạn đã giúp đỡ mình rất nhiều.'] },
    { id: 'en-vi', label: '🇬🇧 Anh → 🇻🇳 Việt', placeholder: 'Nhập câu tiếng Anh cần dịch tự nhiên sang tiếng Việt...', samples: ['I am looking forward to seeing you.', 'Could you please speak a bit slower?', 'It makes a lot of sense.'] },
    { id: 'vi-zh', label: '🇻🇳 Việt → 🇨🇳 Trung', placeholder: 'Nhập câu tiếng Việt cần dịch sang tiếng Trung chuẩn...', samples: ['Rất vui được gặp bạn.', 'Món này bao nhiêu tiền?', 'Tôi đang học tiếng Trung mỗi ngày.'] },
    { id: 'zh-vi', label: '🇨🇳 Trung → 🇻🇳 Việt', placeholder: 'Nhập câu tiếng Trung (chữ Hán hoặc Pinyin)...', samples: ['请问洗手间在哪里？', '我每天都练习说中文。', '不好意思，我来晚了。'] }
  ];

  let activeTab = 'word'; // 'word' | 'sentence'
  let direction = 'vi-en';
  let inputText = '';
  let loading = false;
  let errorMsg = '';
  let result = null;
  let audioEl = null;

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function playVoice(text, lang) {
    if (!text) return;
    try { if (audioEl) { audioEl.pause(); audioEl = null; } } catch (e) {}
    const url = '/api/tts?lang=' + encodeURIComponent(lang) + '&text=' + encodeURIComponent(text.slice(0, 180));
    try {
      const a = new Audio(url);
      audioEl = a;
      a.play().catch(() => {
        if (window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined') {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.lang = lang;
          window.speechSynthesis.speak(u);
        }
      });
    } catch (e) {}
  }

  function targetLangOf(dir) {
    return dir.split('-')[1] || 'en';
  }

  function speakButtonsHtml(text, dir) {
    const tl = targetLangOf(dir);
    const safe = esc(text);
    if (tl === 'en') {
      return `
        <button type="button" data-st-speak="${safe}" data-st-lang="en-GB" class="st49-btn">🔊 Anh–Anh</button>
        <button type="button" data-st-speak="${safe}" data-st-lang="en-US" class="st49-btn">🔊 Anh–Mỹ</button>
      `;
    }
    if (tl === 'zh') {
      const zhLang = (typeof state !== 'undefined' && state?.settings?.zhAccent === 'tw') ? 'zh-TW' : 'zh-CN';
      return `<button type="button" data-st-speak="${safe}" data-st-lang="${zhLang}" class="st49-btn">🔊 Nghe tiếng Trung</button>`;
    }
    return '';
  }

  function renderTranslator(host) {
    const curDir = DIRS.find(d => d.id === direction) || DIRS[0];
    host.innerHTML = `
      <div class="st49-wrap">
        <div class="st49-hero">
          <h2>✨ Dịch câu chuẩn bản xứ (Việt ↔ Anh / Trung)</h2>
          <p>Nhập cả câu để nhận bản dịch tự nhiên nhất, bản lịch sự, phát âm chuẩn và giải thích cấu trúc.</p>
          <div class="st49-dirs">
            ${DIRS.map(d => `
              <button type="button" data-st-dir="${d.id}" class="st49-dir ${direction === d.id ? 'is-active' : ''}">${d.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="st49-input-card">
          <textarea id="st49-input" class="st49-textarea" placeholder="${esc(curDir.placeholder)}">${esc(inputText)}</textarea>
          <div class="st49-samples">
            <span class="text-[11px] font-bold text-slate-400">Thử nhanh:</span>
            ${curDir.samples.map(s => `<button type="button" data-st-sample="${esc(s)}" class="st49-sample-btn">${esc(s)}</button>`).join('')}
          </div>
          <div class="st49-actions">
            <button type="button" data-st-clear="1" class="st49-btn" ${!inputText && !result ? 'disabled' : ''}>Xóa</button>
            <button type="button" data-st-go="1" class="st49-btn st49-btn-primary" ${loading ? 'disabled' : ''}>
              ${loading ? '⏳ Đang dịch chuẩn bản xứ...' : '✨ Dịch chuẩn bản xứ →'}
            </button>
          </div>
          ${errorMsg ? `<div class="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">${esc(errorMsg)}</div>` : ''}
        </div>

        ${result ? `
          <div class="st49-result">
            <div class="st49-main-card">
              <span class="st49-badge st49-badge-green">⭐ Tự nhiên, chuẩn bản xứ nhất</span>
              <div class="st49-main-text">${esc(result.natural)}</div>
              ${result.naturalSub ? `<div class="st49-sub-text">${esc(result.naturalSub)}</div>` : ''}
              <div class="flex flex-wrap items-center gap-2 pt-1">
                ${speakButtonsHtml(result.natural, direction)}
                <button type="button" data-st-copy="${esc(result.natural)}" class="st49-btn">📋 Sao chép</button>
                <button type="button" data-st-save="1" class="st49-btn">＋ Lưu sổ tay</button>
              </div>
            </div>

            ${(result.polite || result.short) ? `
              <div class="st49-alt-grid">
                ${result.polite ? `
                  <div class="st49-alt-card">
                    <span class="st49-badge st49-badge-blue">🎩 Lịch sự / Công việc</span>
                    <div class="text-base font-extrabold text-slate-900 leading-snug">${esc(result.polite)}</div>
                    ${result.politeSub ? `<div class="st49-sub-text text-xs">${esc(result.politeSub)}</div>` : ''}
                    <div class="flex flex-wrap gap-1.5 pt-1">
                      ${speakButtonsHtml(result.polite, direction)}
                      <button type="button" data-st-copy="${esc(result.polite)}" class="st49-btn">📋 Sao chép</button>
                    </div>
                  </div>
                ` : ''}
                ${result.short ? `
                  <div class="st49-alt-card">
                    <span class="st49-badge st49-badge-amber">💬 Ngắn gọn khi nói</span>
                    <div class="text-base font-extrabold text-slate-900 leading-snug">${esc(result.short)}</div>
                    <div class="flex flex-wrap gap-1.5 pt-1">
                      ${speakButtonsHtml(result.short, direction)}
                      <button type="button" data-st-copy="${esc(result.short)}" class="st49-btn">📋 Sao chép</button>
                    </div>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            ${(result.explain || (Array.isArray(result.keywords) && result.keywords.length)) ? `
              <div class="st49-explain-card">
                ${result.explain ? `<div class="text-sm text-slate-800 leading-relaxed"><strong class="text-amber-800">💡 Giải thích nhanh:</strong> ${esc(result.explain)}</div>` : ''}
                ${Array.isArray(result.keywords) && result.keywords.length ? `
                  <div class="space-y-1.5">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Cụm từ đáng nhớ</div>
                    <div class="st49-kw-list">
                      ${result.keywords.map(k => `<span class="st49-kw"><b>${esc(k.term)}</b> — ${esc(k.meaning)}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  async function doTranslate(host) {
    const inp = host.querySelector('#st49-input');
    if (inp) inputText = inp.value;
    const clean = inputText.trim();
    if (!clean || loading) return;

    loading = true;
    errorMsg = '';
    renderTranslator(host);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'sentence_translate', text: clean.slice(0, 400), direction })
      });
      const data = await res.json();
      if (!res.ok || !data.natural) throw new Error(data.error || 'Chưa dịch được câu này. Hãy thử lại.');
      result = data;
    } catch (err) {
      errorMsg = err.message || 'Không kết nối được dịch vụ dịch. Hãy thử lại sau.';
    } finally {
      loading = false;
      renderTranslator(host);
    }
  }

  function bindTranslator(host) {
    if (host.dataset.stBound) return;
    host.dataset.stBound = '1';

    host.addEventListener('click', e => {
      const dirBtn = e.target.closest('[data-st-dir]');
      if (dirBtn) {
        direction = dirBtn.dataset.stDir;
        result = null;
        errorMsg = '';
        renderTranslator(host);
        return;
      }
      const sampleBtn = e.target.closest('[data-st-sample]');
      if (sampleBtn) {
        inputText = sampleBtn.dataset.stSample;
        renderTranslator(host);
        doTranslate(host);
        return;
      }
      if (e.target.closest('[data-st-clear]')) {
        inputText = '';
        result = null;
        errorMsg = '';
        renderTranslator(host);
        return;
      }
      if (e.target.closest('[data-st-go]')) {
        doTranslate(host);
        return;
      }
      const spk = e.target.closest('[data-st-speak]');
      if (spk) {
        playVoice(spk.dataset.stSpeak, spk.dataset.stLang);
        return;
      }
      const cp = e.target.closest('[data-st-copy]');
      if (cp) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(cp.dataset.stCopy).then(() => {
            if (typeof showToast === 'function') showToast('Đã sao chép câu dịch!');
          }).catch(() => {});
        }
        return;
      }
      if (e.target.closest('[data-st-save]') && result) {
        if (typeof state !== 'undefined' && state) {
          const entry = `- [Dịch câu] ${result.natural}${result.naturalSub ? ' (' + result.naturalSub + ')' : ''}: ${inputText.trim()}`;
          if (!String(state.notebook || '').split('\n').includes(entry)) {
            state.notebook = state.notebook ? state.notebook + '\n' + entry : entry;
            if (typeof saveState === 'function') saveState();
          }
          if (typeof showToast === 'function') showToast('Đã lưu vào Sổ tay cá nhân!');
        }
      }
    });

    host.addEventListener('input', e => {
      if (e.target.id === 'st49-input') inputText = e.target.value;
    });

    host.addEventListener('keydown', e => {
      if (e.target.id === 'st49-input' && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        doTranslate(host);
      }
    });
  }

  function installHook() {
    if (!window.EngStartDictionary || window.EngStartDictionary._st49Wrapped) return;
    const origRender = window.EngStartDictionary.render;
    window.EngStartDictionary._st49Wrapped = true;

    window.EngStartDictionary.render = function (el, opts) {
      if (!el) return origRender.call(this, el, opts);

      let tabsBar = el.querySelector('#st49-tabs-bar');
      let wordBox = el.querySelector('#st49-word-box');
      let sentBox = el.querySelector('#st49-sentence-box');

      if (!tabsBar) {
        el.innerHTML = `
          <div id="st49-tabs-bar" class="st49-tabs" role="tablist">
            <button type="button" role="tab" data-st-tab="word" class="st49-tab ${activeTab === 'word' ? 'is-active' : ''}">📖 Tra từ điển</button>
            <button type="button" role="tab" data-st-tab="sentence" class="st49-tab ${activeTab === 'sentence' ? 'is-active' : ''}">✨ Dịch câu chuẩn bản xứ</button>
          </div>
          <div id="st49-word-box"></div>
          <div id="st49-sentence-box" class="hidden"></div>
        `;
        tabsBar = el.querySelector('#st49-tabs-bar');
        wordBox = el.querySelector('#st49-word-box');
        sentBox = el.querySelector('#st49-sentence-box');

        tabsBar.addEventListener('click', e => {
          const t = e.target.closest('[data-st-tab]');
          if (!t) return;
          activeTab = t.dataset.stTab;
          tabsBar.querySelectorAll('[data-st-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.stTab === activeTab));
          wordBox.classList.toggle('hidden', activeTab !== 'word');
          sentBox.classList.toggle('hidden', activeTab !== 'sentence');
          if (activeTab === 'sentence') {
            renderTranslator(sentBox);
            bindTranslator(sentBox);
          }
        });
      }

      origRender.call(this, wordBox, opts);
      wordBox.classList.toggle('hidden', activeTab !== 'word');
      sentBox.classList.toggle('hidden', activeTab !== 'sentence');
      if (activeTab === 'sentence') {
        renderTranslator(sentBox);
        bindTranslator(sentBox);
      }
    };
  }

  installHook();
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', installHook, { once: true });
  }
})();
