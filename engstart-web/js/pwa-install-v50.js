/* EngStart PWA Install Helper v50 */
(function () {
  'use strict';

  const DISMISS_KEY = 'nt_pwa_dismiss_v50';

  // Register Service Worker on HTTPS/localhost
  if ('serviceWorker' in navigator && window.location && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      const sw = navigator.serviceWorker;
      const previous = sw.controller;
      let refreshing = false;
      sw.addEventListener('controllerchange', () => {
        // Upgrade an existing installation once, without losing an active exercise/call.
        if (!previous || refreshing || !sw.controller || previous === sw.controller) return;
        refreshing = true;
        const busy = document.querySelector('input:focus,textarea:focus,dialog[open],body.nt-call-open') ||
          ui.session || ui.isListening || ui.aiLoading || ui.oqDashActive || !['home','settings'].includes(state.mainNav);
        if (!busy && cloudSyncStatus !== 'saving') location.reload();
        else if (typeof showToast === 'function') showToast('Đã có bản cập nhật. Mở lại ứng dụng khi học xong nhé.');
      });
      sw.register('/sw.js', { updateViaCache: 'none' }).then(reg => {
        let checked = Date.now();
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden && Date.now() - checked > 60000) {
            checked = Date.now();
            reg.update().catch(() => {});
          }
        });
      }).catch(() => {});
    });
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      || window.navigator.standalone === true;
  }

  function isDismissed() {
    try {
      const ts = Number(localStorage.getItem(DISMISS_KEY) || 0);
      return ts && (Date.now() - ts < 7 * 24 * 60 * 60 * 1000);
    } catch { return false; }
  }

  function markDismissed() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch {}
  }

  let deferredPrompt = null;

  function renderInstallPill(isIos) {
    if (isStandalone() || isDismissed() || document.getElementById('nt-pwa-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'nt-pwa-bar';
    bar.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:9990;max-width:340px;background:#125640;color:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 10px 28px rgba(18,86,64,.32);display:flex;align-items:center;gap:10px;font-family:Inter,system-ui,sans-serif;';
    bar.innerHTML = `
      <img src="./assets/icon-192.png" alt="NT" style="width:38px;height:38px;border-radius:10px;flex-shrink:0;border:1px solid rgba(255,255,255,.25);" />
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:800;line-height:1.25;">Cài App Nguyễn Thành</div>
        <div id="nt-pwa-sub" style="font-size:11px;opacity:.9;line-height:1.35;margin-top:2px;">
          ${isIos ? 'Bấm Chia sẻ (□↑) → Thêm vào Màn hình chính' : 'Mở toàn màn hình nhanh như app thật'}
        </div>
      </div>
      ${isIos ? '' : '<button type="button" id="nt-pwa-install-btn" style="background:#fff;color:#125640;border:none;border-radius:10px;padding:7px 11px;font-size:12px;font-weight:800;cursor:pointer;flex-shrink:0;">Cài ngay</button>'}
      <button type="button" id="nt-pwa-close-btn" aria-label="Đóng" style="background:transparent;color:#fff;border:none;font-size:16px;opacity:.8;cursor:pointer;padding:2px 4px;flex-shrink:0;">×</button>
    `;
    document.body.appendChild(bar);

    const closeBtn = document.getElementById('nt-pwa-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        markDismissed();
        bar.remove();
      });
    }

    const instBtn = document.getElementById('nt-pwa-install-btn');
    if (instBtn) {
      instBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        try { await deferredPrompt.prompt(); await deferredPrompt.userChoice; } catch {}
        deferredPrompt = null;
        bar.remove();
      });
    }
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    renderInstallPill(false);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    const bar = document.getElementById('nt-pwa-bar');
    if (bar) bar.remove();
  });

  // Show gentle iOS Safari Add-to-Home-Screen hint on iPhone/iPad
  const ua = navigator.userAgent || '';
  const isIosSafari = /iPhone|iPad|iPod/i.test(ua) && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua);
  if (isIosSafari && !isStandalone()) {
    window.addEventListener('load', () => setTimeout(() => renderInstallPill(true), 2500));
  }
})();
