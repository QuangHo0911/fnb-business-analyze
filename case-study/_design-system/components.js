/* ==========================================================================
   Visual Essay Design System — components.js (v1.1, zero-build)
   Thin vanilla JS helpers for shadcn/ui Tier 3 interactive overlays & inputs.
   Zero dependencies. Zero hardcoded hex. Zero React/Radix/npm.
   Limits honestly documented per R-013: provides open/close, Esc, outside
   click, viewport clamping, and Vietnamese diacritic-insensitive filtering.
   ========================================================================== */
(function () {
  'use strict';

  function foldVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function closeAllMenus(except) {
    document.querySelectorAll('.ui-dropdown__content:not([hidden]), .ui-popover__content:not([hidden]), .ui-context-menu:not([hidden]), .ui-menubar__content:not([hidden])').forEach((el) => {
      if (el !== except) {
        el.hidden = true;
        const trig = el.closest('[data-slot="dropdown-menu"], [data-slot="popover"], [data-slot="menubar-menu"]')?.querySelector('[aria-expanded]');
        if (trig) trig.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function clampMenuToViewport(panel, anchorRect) {
    panel.style.left = '';
    panel.style.right = '';
    panel.style.top = '';
    panel.style.position = '';
    const r = panel.getBoundingClientRect();
    const pad = 8;
    if (anchorRect) {
      panel.style.position = 'fixed';
      let left = anchorRect.left;
      let top = anchorRect.bottom + 4;
      if (left + r.width > window.innerWidth - pad) left = Math.max(pad, window.innerWidth - r.width - pad);
      if (left < pad) left = pad;
      if (top + r.height > window.innerHeight - pad) top = Math.max(pad, anchorRect.top - r.height - 4);
      panel.style.left = left + 'px';
      panel.style.top = top + 'px';
      return;
    }
    if (r.right > window.innerWidth - pad) {
      panel.style.left = 'auto';
      panel.style.right = '0';
    }
  }

  // 1. Dropdown Menu & Popover & Menubar triggers
  document.addEventListener('click', (e) => {
    const ddTrig = e.target.closest('[data-dropdown-trigger]');
    if (ddTrig) {
      e.stopPropagation();
      const root = ddTrig.closest('[data-slot="dropdown-menu"], [data-slot="popover"], [data-slot="menubar-menu"]');
      const panel = root?.querySelector('[data-dropdown-panel], [data-popover-panel], [data-menubar-panel]');
      if (!panel) return;
      const willOpen = panel.hidden;
      closeAllMenus(willOpen ? panel : null);
      panel.hidden = !willOpen;
      ddTrig.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        if (window.innerWidth < 640) clampMenuToViewport(panel, ddTrig.getBoundingClientRect());
        else clampMenuToViewport(panel, null);
      }
      return;
    }

    const menuItem = e.target.closest('[data-slot="dropdown-menu-item"], [data-slot="context-menu-item"], [data-slot="menubar-item"]');
    if (menuItem) {
      if (menuItem.hasAttribute('data-menu-checkable')) {
        const checked = menuItem.getAttribute('aria-checked') === 'true';
        menuItem.setAttribute('aria-checked', String(!checked));
        return;
      }
      closeAllMenus(null);
      return;
    }

    // Dialog / AlertDialog / Sheet / Drawer openers
    const openBtn = e.target.closest('[data-dialog-open]');
    if (openBtn) {
      const dlg = document.getElementById(openBtn.getAttribute('data-dialog-open'));
      if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      return;
    }
    const closeBtn = e.target.closest('[data-dialog-close]');
    if (closeBtn) {
      const dlg = closeBtn.closest('dialog');
      if (dlg) dlg.close();
      return;
    }

    // Toggle button
    const tog = e.target.closest('[data-slot="toggle"]');
    if (tog && !tog.disabled) {
      const pressed = tog.getAttribute('aria-pressed') === 'true';
      const grp = tog.closest('[data-slot="toggle-group"][data-type="single"]');
      if (grp) {
        grp.querySelectorAll('[data-slot="toggle"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        tog.setAttribute('aria-pressed', String(!pressed));
      } else {
        tog.setAttribute('aria-pressed', String(!pressed));
      }
      return;
    }

    // Tabs (supports multiple independent tab groups)
    const tabTrig = e.target.closest('[data-tab-target]');
    if (tabTrig) {
      const tabRoot = tabTrig.closest('[data-slot="tabs"]') || document;
      tabRoot.querySelectorAll('[data-tab-target]').forEach((b) => b.setAttribute('aria-selected', 'false'));
      tabRoot.querySelectorAll('[data-slot="tabs-content"]').forEach((p) => { p.hidden = true; });
      tabTrig.setAttribute('aria-selected', 'true');
      const target = document.getElementById(tabTrig.getAttribute('data-tab-target'));
      if (target) target.hidden = false;
      return;
    }

    // Sidebar toggle
    const sbBtn = e.target.closest('[data-sidebar-toggle]');
    if (sbBtn) {
      const wrap = sbBtn.closest('[data-slot="sidebar-wrapper"]');
      if (wrap) wrap.classList.toggle('is-collapsed');
      return;
    }

    // Toast demo trigger
    const toastBtn = e.target.closest('[data-toast-demo]');
    if (toastBtn) {
      showToast({
        title: toastBtn.getAttribute('data-toast-title') || 'Đã lưu cập nhật',
        description: toastBtn.getAttribute('data-toast-desc') || 'Dữ liệu đồng bộ thành công với Design System.',
        variant: toastBtn.getAttribute('data-toast-variant') || 'default',
      });
      return;
    }

    // Message scroller jump bottom
    const scrollBtn = e.target.closest('[data-scroll-bottom]');
    if (scrollBtn) {
      const vp = scrollBtn.closest('[data-slot="message-scroller"]')?.querySelector('[data-slot="message-scroller-viewport"]');
      if (vp) vp.scrollTo({ top: vp.scrollHeight, behavior: 'smooth' });
      return;
    }

    // Carousel prev / next
    const carBtn = e.target.closest('[data-carousel-dir]');
    if (carBtn) {
      const track = carBtn.closest('[data-slot="carousel"]')?.querySelector('[data-slot="carousel-content"]');
      if (track) {
        const dir = Number(carBtn.getAttribute('data-carousel-dir')) || 1;
        track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: 'smooth' });
      }
      return;
    }

    // Outside click closes dropdown/popover/context menus
    if (!e.target.closest('.ui-dropdown__content, .ui-popover__content, .ui-context-menu, .ui-menubar__content, [data-dropdown-trigger]')) {
      closeAllMenus(null);
    }
  });

  // Backdrop click closes dialog/sheet/drawer (NEVER alert-dialog)
  document.querySelectorAll('dialog[data-slot="dialog"], dialog[data-slot="sheet"], dialog[data-slot="drawer"], dialog[data-slot="command-dialog"]').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Escape closes open popovers & menus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllMenus(null);
  });

  // Context Menu
  document.querySelectorAll('[data-context-target]').forEach((zone) => {
    zone.addEventListener('contextmenu', (e) => {
      const menu = document.getElementById(zone.getAttribute('data-context-target'));
      if (!menu) return;
      e.preventDefault();
      closeAllMenus(menu);
      menu.hidden = false;
      clampMenuToViewport(menu, { left: e.clientX, top: e.clientY, bottom: e.clientY });
    });
  });

  // Navigation menu: keep one sibling <details> open at a time
  document.querySelectorAll('[data-slot="navigation-menu"] details').forEach((det) => {
    det.addEventListener('toggle', () => {
      if (!det.open) return;
      det.closest('[data-slot="navigation-menu"]').querySelectorAll('details').forEach((other) => {
        if (other !== det) other.open = false;
      });
    });
  });

  // Combobox (Vietnamese diacritic-insensitive filter)
  document.querySelectorAll('[data-slot="combobox"]').forEach((box) => {
    const input = box.querySelector('input');
    const list = box.querySelector('[data-slot="combobox-list"]');
    const empty = box.querySelector('[data-slot="combobox-empty"]');
    if (!input || !list) return;
    const options = Array.from(list.querySelectorAll('[data-slot="combobox-item"]'));

    function filter() {
      const q = foldVi(input.value);
      let shown = 0;
      options.forEach((opt) => {
        const hit = !q || foldVi(opt.textContent).includes(q);
        opt.hidden = !hit;
        if (hit) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    }

    input.addEventListener('focus', () => { list.hidden = false; filter(); });
    input.addEventListener('input', () => { list.hidden = false; filter(); });
    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        options.forEach((o) => o.setAttribute('aria-selected', 'false'));
        opt.setAttribute('aria-selected', 'true');
        input.value = opt.textContent.trim();
        list.hidden = true;
      });
    });
    document.addEventListener('click', (e) => {
      if (!box.contains(e.target)) list.hidden = true;
    });
  });

  // Command palette filter
  document.querySelectorAll('[data-slot="command"]').forEach((cmd) => {
    const input = cmd.querySelector('[data-slot="command-input"]');
    const items = Array.from(cmd.querySelectorAll('[data-slot="command-item"]'));
    const empty = cmd.querySelector('[data-slot="command-empty"]');
    if (!input) return;
    input.addEventListener('input', () => {
      const q = foldVi(input.value);
      let shown = 0;
      items.forEach((it) => {
        const hit = !q || foldVi(it.textContent).includes(q);
        it.hidden = !hit;
        if (hit) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // Input OTP auto-advance & backspace
  document.querySelectorAll('[data-slot="input-otp"]').forEach((otp) => {
    const boxes = Array.from(otp.querySelectorAll('input'));
    boxes.forEach((el, idx) => {
      el.addEventListener('input', () => {
        el.value = el.value.replace(/\D/g, '').slice(0, 1);
        if (el.value && idx < boxes.length - 1) boxes[idx + 1].focus();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !el.value && idx > 0) boxes[idx - 1].focus();
      });
    });
  });

  // Slider fill percentage sync
  function syncSlider(el) {
    const min = Number(el.min || 0);
    const max = Number(el.max || 100);
    const val = Number(el.value || 0);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty('--slider-pct', pct + '%');
  }
  document.querySelectorAll('.ui-slider').forEach((el) => {
    syncSlider(el);
    el.addEventListener('input', () => syncSlider(el));
  });

  // Sonner-style Toast stack
  const ICON_PATHS = {
    default: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    destructive: '<path d="m15 9-6 6"/><path d="m9 9 6 6"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/>',
  };

  function showToast(opts) {
    let stack = document.getElementById('ui-toaster');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'ui-toaster';
      stack.className = 'ui-toaster';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }
    const v = opts.variant || 'default';
    const el = document.createElement('div');
    el.className = 'ui-toast' + (v !== 'default' ? ' ui-toast--' + v : '');
    el.setAttribute('role', 'status');
    const path = ICON_PATHS[v] || ICON_PATHS.default;
    el.innerHTML = `<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg><div class="ui-toast__body"><div class="ui-toast__title"></div><div class="ui-toast__desc"></div></div>`;
    el.querySelector('.ui-toast__title').textContent = opts.title || 'Thông báo';
    el.querySelector('.ui-toast__desc').textContent = opts.description || '';
    stack.appendChild(el);
    window.setTimeout(() => {
      el.classList.add('is-leaving');
      window.setTimeout(() => el.remove(), 220);
    }, opts.duration || 3600);
  }

  window.DSUI = { toast: showToast, closeAllMenus: closeAllMenus };
})();
