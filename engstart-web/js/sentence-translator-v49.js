/* EngStart Sentence Translator v49 — wraps Dictionary page with 2 tabs: Tra từ điển | Dịch câu chuẩn */
(function () {
  'use strict';

  function ensureStyles() {
    if (document.getElementById('st49-inline-css')) return;
    const st = document.createElement('style');
    st.id = 'st49-inline-css';
    st.textContent = `/* EngStart Sentence Translator v49 — inside Dictionary page */
.st49-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  background: #F4EFE3;
  padding: 5px;
  border-radius: 16px;
  border: 1px solid #E5DEC9;
  margin-bottom: 14px;
}

.st49-tab {
  padding: 8px 16px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 800;
  color: #57534E;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.16s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.st49-tab:hover {
  color: #1F2937;
}

.st49-tab.is-active {
  background: linear-gradient(135deg, #0284C7, #2563EB);
  color: #FFFFFF;
  box-shadow: 0 3px 10px rgba(2, 132, 199, 0.25);
}

.st49-wrap {
  max-width: 920px;
  margin: 0 auto;
  display: grid;
  gap: 16px;
}

.st49-hero {
  position: relative;
  border-radius: 22px;
  padding: 20px 22px;
  border: 1.5px solid #BAE6FD;
  background-color: #E8F5FE;
  background-image:
    linear-gradient(135deg, rgba(224, 242, 254, 0.94), rgba(237, 233, 254, 0.88)),
    linear-gradient(to right, rgba(2, 132, 199, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(2, 132, 199, 0.08) 1px, transparent 1px);
  background-size: 100% 100%, 20px 20px, 20px 20px;
  box-shadow: 0 6px 20px rgba(14, 116, 144, 0.08);
}

.st49-hero h2 {
  font-size: 20px;
  font-weight: 900;
  color: #0F2942;
  margin: 0 0 4px;
}

.st49-hero p {
  font-size: 13px;
  color: #475569;
  margin: 0;
}

.st49-dirs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.st49-dir {
  padding: 7px 13px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  border: 1px solid #CBD5E1;
  background: rgba(255, 255, 255, 0.86);
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.st49-dir.is-active {
  background: #0F2942;
  border-color: #0F2942;
  color: #FFFFFF;
}

.st49-input-card {
  background: #FFFDF8;
  border: 1.5px solid #E6DEC9;
  border-radius: 20px;
  padding: 18px;
  display: grid;
  gap: 12px;
  box-shadow: 0 4px 14px rgba(74, 58, 34, 0.05);
}

.st49-textarea {
  width: 100%;
  min-height: 92px;
  resize: vertical;
  border-radius: 14px;
  border: 1.5px solid #CBD5E1;
  background: #FFFFFF;
  padding: 12px 14px;
  font-size: 15px;
  font-weight: 600;
  color: #0F172A;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.st49-textarea:focus {
  border-color: #0284C7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);
}

.st49-samples {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.st49-sample-btn {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid #E5DEC9;
  background: #FAF6EC;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.st49-sample-btn:hover {
  border-color: #0284C7;
  color: #0284C7;
  background: #F0F9FF;
}

.st49-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.st49-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 800;
  border: 1px solid #CBD5E1;
  background: #FFFFFF;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.st49-btn:hover:not(:disabled) {
  border-color: #0284C7;
  color: #0369A1;
}

.st49-btn-primary {
  background: linear-gradient(135deg, #0284C7, #2563EB);
  border-color: transparent;
  color: #FFFFFF;
  padding: 10px 20px;
  font-size: 13px;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.25);
}

.st49-btn-primary:hover:not(:disabled) {
  filter: brightness(1.06);
  color: #FFFFFF;
}

.st49-btn:disabled {
  opacity: 0.65;
  cursor: default;
}

.st49-result {
  display: grid;
  gap: 14px;
}

.st49-main-card {
  border-radius: 20px;
  padding: 20px;
  background: linear-gradient(135deg, #F0FDF4, #FFFFFF);
  border: 1.5px solid #86EFAC;
  box-shadow: 0 6px 18px rgba(22, 163, 74, 0.08);
  display: grid;
  gap: 10px;
}

.st49-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  width: fit-content;
}

.st49-badge-green { background: #DCFCE7; color: #15803D; }
.st49-badge-blue { background: #E0F2FE; color: #0369A1; }
.st49-badge-amber { background: #FEF3C7; color: #B45309; }

.st49-main-text {
  font-size: clamp(19px, 2.5vw, 24px);
  font-weight: 900;
  color: #0F172A;
  line-height: 1.35;
}

.st49-sub-text {
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #0369A1;
}

.st49-alt-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 720px) {
  .st49-alt-grid { grid-template-columns: 1fr 1fr; }
}

.st49-alt-card {
  border-radius: 18px;
  padding: 16px;
  background: #FFFFFF;
  border: 1.5px solid #E6DEC9;
  display: grid;
  gap: 8px;
  align-content: start;
}

.st49-explain-card {
  border-radius: 18px;
  padding: 16px 18px;
  background: #FAF6EE;
  border: 1px solid #E5DEC9;
  display: grid;
  gap: 10px;
}

.st49-kw-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.st49-kw {
  padding: 5px 11px;
  border-radius: 10px;
  background: #FFFFFF;
  border: 1px solid #E2D9C5;
  font-size: 12px;
  color: #334155;
}`;
    document.head.appendChild(st);
  }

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
  let utterance = null;
  let pending = null;

  function stopTranslationAudio() {
    const a = audioEl;
    audioEl = null;
    if (a) { a.pause(); a.removeAttribute('src'); a.load(); }
    if (utterance) {
      utterance.onend = utterance.onerror = null;
      utterance = null;
      window.speechSynthesis?.cancel();
    }
  }

  function cancelTranslation() {
    pending?.abort();
    pending = null;
    loading = false;
    stopTranslationAudio();
  }
  window.addEventListener('pagehide', cancelTranslation);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTranslationAudio();
  });

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function playVoice(text, lang) {
    if (!text) return;
    stopTranslationAudio();
    const url = '/api/tts?lang=' + encodeURIComponent(lang) + '&text=' + encodeURIComponent(text.slice(0, 180));
    try {
      const a = new Audio(url);
      audioEl = a;
      a.play().catch(() => {
        if (audioEl !== a || document.hidden || activeTab !== 'sentence') return;
        if (window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined') {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          utterance = u;
          u.onend = u.onerror = () => { if (utterance === u) utterance = null; };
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
          <textarea id="st49-input" class="st49-textarea" maxlength="400" placeholder="${esc(curDir.placeholder)}">${esc(inputText)}</textarea>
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
    if (typeof state !== 'undefined' && state?.settings?.allowAi === false) {
      errorMsg = 'Bạn đang tắt quyền gửi nội dung cho AI trong Cài đặt → Quyền riêng tư. Hãy bật lại để dùng Dịch câu chuẩn bản xứ.';
      renderTranslator(host);
      return;
    }

    stopTranslationAudio();
    const request = new AbortController();
    pending = request;
    const timer = setTimeout(() => request.abort(), 23000);
    result = null;
    loading = true;
    errorMsg = '';
    renderTranslator(host);

    try {
      const res = await fetch('/api/chat', {
        signal: request.signal, method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'sentence_translate', text: clean.slice(0, 400), direction })
      });
      const data = await res.json();
      if (pending !== request) return;
      if (!res.ok || !data.natural) throw new Error(data.error || 'Chưa dịch được câu này. Hãy thử lại.');
      result = { ...data, keywords: Array.isArray(data.keywords) ? data.keywords.filter(k => k?.term && k.meaning) : [] };
    } catch (err) {
      if (pending !== request) return;
      errorMsg = request.signal.aborted ? 'Dịch quá thời gian chờ, bạn thử lại nhé.' :
        (err instanceof TypeError || err instanceof SyntaxError ? 'Chưa kết nối được dịch vụ dịch.' : err.message);
    } finally {
      clearTimeout(timer);
      if (pending === request) {
        pending = null;
        loading = false;
        if (host.isConnected && activeTab === 'sentence') renderTranslator(host);
      }
    }
  }

  function bindTranslator(host) {
    if (host.dataset.stBound) return;
    host.dataset.stBound = '1';

    host.addEventListener('click', e => {
      const dirBtn = e.target.closest('[data-st-dir]');
      if (dirBtn) {
        cancelTranslation();
        direction = dirBtn.dataset.stDir;
        result = null;
        errorMsg = '';
        renderTranslator(host);
        return;
      }
      const sampleBtn = e.target.closest('[data-st-sample]');
      if (sampleBtn) {
        cancelTranslation();
        inputText = sampleBtn.dataset.stSample;
        renderTranslator(host);
        doTranslate(host);
        return;
      }
      if (e.target.closest('[data-st-clear]')) {
        cancelTranslation();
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
      if (e.target.id !== 'st49-input') return;
      inputText = e.target.value;
      const update = loading || result || errorMsg;
      cancelTranslation();
      result = null;
      errorMsg = '';
      host.querySelector('[data-st-clear]').disabled = !inputText;
      if (update) {
        host.querySelector('.st49-result')?.remove();
        host.querySelector('.st49-input-card .text-rose-700')?.remove();
        const go = host.querySelector('[data-st-go]');
        go.disabled = false;
        go.textContent = '✨ Dịch chuẩn bản xứ →';
      }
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
    const origLeave = window.EngStartDictionary.leave;
    window.EngStartDictionary.leave = function () {
      cancelTranslation();
      return origLeave.call(this);
    };
    window.EngStartDictionary._st49Wrapped = true;

    window.EngStartDictionary.render = function (el, opts) {
      ensureStyles();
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
          if (activeTab === t.dataset.stTab) return;
          if (activeTab === 'sentence') cancelTranslation();
          else origLeave.call(window.EngStartDictionary);
          activeTab = t.dataset.stTab;
          tabsBar.querySelectorAll('[data-st-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.stTab === activeTab));
          wordBox.classList.toggle('hidden', activeTab !== 'word');
          sentBox.classList.toggle('hidden', activeTab !== 'sentence');
          if (activeTab === 'sentence') {
            renderTranslator(sentBox);
            bindTranslator(sentBox);
          } else {
            origRender.call(window.EngStartDictionary, wordBox, opts);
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
