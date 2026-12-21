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
    document.querySelectorAll('.ui-dropdown__content:not([hidden]), .ui-popover__content:not([hidden]), .ui-context-menu:not([hidden]), .ui-menubar__content:not([hidden]), .ui-select-menu__content:not([hidden])').forEach((el) => {
      if (el !== except) {
        el.hidden = true;
        const root = el.closest('[data-slot="dropdown-menu"], [data-slot="popover"], [data-slot="menubar-menu"], [data-slot="select"]');
        const trig = root?.querySelector('[aria-expanded]') || el._uiTrigger;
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

    // Outside click closes dropdown/popover/context/select menus
    if (!e.target.closest('.ui-dropdown__content, .ui-popover__content, .ui-context-menu, .ui-menubar__content, .ui-select-menu__content, .ui-select-menu__trigger, [data-dropdown-trigger]')) {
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
  function syncAllSliders() {
    document.querySelectorAll('.ui-slider').forEach((el) => syncSlider(el));
  }
  document.querySelectorAll('.ui-slider').forEach((el) => {
    syncSlider(el);
    el.addEventListener('input', () => syncSlider(el));
    el.addEventListener('change', () => syncSlider(el));
  });

  // Custom Select Menu (shadcn/ui new-york-v4 progressive enhancement for select[data-ui-select])
  const CHEVRON_DOWN_SVG = '<svg class="ui-icon ui-select-menu__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>';
  const CHECK_SVG = '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5" /></svg>';
  const enhancedSelects = [];

  function positionSelectPanel(trig, panel) {
    const pad = 8;
    const rect = trig.getBoundingClientRect();
    panel.style.minWidth = Math.max(Math.round(rect.width), 192) + 'px';
    panel.style.left = pad + 'px';
    panel.style.top = pad + 'px';
    const pr = panel.getBoundingClientRect();
    let left = rect.left;
    let top = rect.bottom + 4;
    if (left + pr.width > window.innerWidth - pad) {
      left = Math.max(pad, window.innerWidth - pr.width - pad);
    }
    if (left < pad) left = pad;
    if (top + pr.height > window.innerHeight - pad && rect.top - pr.height - 4 >= pad) {
      top = rect.top - pr.height - 4;
    } else if (top + pr.height > window.innerHeight - pad) {
      top = Math.max(pad, window.innerHeight - pr.height - pad);
    }
    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(top) + 'px';
  }

  function syncSelect(entry) {
    const { select, valueSpan, items } = entry;
    const opt = select.options[select.selectedIndex] || select.options[0];
    valueSpan.textContent = opt ? opt.textContent.trim() : '';
    entry.trigger.disabled = select.disabled;
    items.forEach((btn) => {
      const selected = btn.dataset.value === select.value;
      btn.setAttribute('aria-selected', String(selected));
    });
  }

  function syncAllSelects() {
    enhancedSelects.forEach(syncSelect);
  }

  function enhanceSelect(select) {
    if (select.dataset.uiEnhanced === 'true') return;
    select.dataset.uiEnhanced = 'true';

    const wrap = document.createElement('div');
    wrap.className = 'ui-select-menu';
    wrap.setAttribute('data-slot', 'select');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ui-select-menu__trigger';
    trigger.setAttribute('data-slot', 'select-trigger');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    if (select.getAttribute('aria-label')) {
      trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
    }

    const valueSpan = document.createElement('span');
    valueSpan.className = 'ui-select-menu__value';
    trigger.appendChild(valueSpan);
    trigger.insertAdjacentHTML('beforeend', CHEVRON_DOWN_SVG);

    const panel = document.createElement('div');
    panel.className = 'ui-select-menu__content';
    panel.setAttribute('data-slot', 'select-content');
    panel.setAttribute('role', 'listbox');
    panel.hidden = true;
    panel._uiTrigger = trigger;

    const items = Array.from(select.options).map((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ui-select-menu__item';
      btn.setAttribute('data-slot', 'select-item');
      btn.setAttribute('role', 'option');
      btn.dataset.value = opt.value;
      btn.disabled = opt.disabled;
      const lbl = document.createElement('span');
      lbl.textContent = opt.textContent.trim();
      const chk = document.createElement('span');
      chk.className = 'ui-select-menu__check';
      chk.setAttribute('aria-hidden', 'true');
      chk.innerHTML = CHECK_SVG;
      btn.appendChild(lbl);
      btn.appendChild(chk);
      panel.appendChild(btn);
      return btn;
    });

    const entry = { select, wrap, trigger, valueSpan, panel, items };
    enhancedSelects.push(entry);

    select.parentNode.insertBefore(wrap, select);
    select.classList.add('ui-select-menu__native');
    select.setAttribute('tabindex', '-1');
    select.setAttribute('aria-hidden', 'true');
    wrap.appendChild(select);
    wrap.appendChild(trigger);
    // Append floating listbox to body so sticky/overflow containers (.viz-stage) never clip it
    document.body.appendChild(panel);

    if (select.id) {
      const lbl = document.querySelector(`label[for="${select.id}"]`);
      if (lbl) {
        lbl.addEventListener('click', (e) => {
          if (e.target.closest('.ui-select-menu__trigger')) return;
          e.preventDefault();
          trigger.focus();
        });
      }
    }

    function openPanel(focusSelected) {
      closeAllMenus(panel);
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      positionSelectPanel(trigger, panel);
      if (focusSelected) {
        const active = items.find((b) => b.getAttribute('aria-selected') === 'true' && !b.disabled) || items.find((b) => !b.disabled);
        if (active) active.focus({ preventScroll: true });
      }
    }

    function closePanel(restoreFocus) {
      panel.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (panel.hidden) openPanel(false);
      else closePanel(false);
    });

    trigger.addEventListener('keydown', (e) => {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openPanel(true);
      }
    });

    items.forEach((btn, idx) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (btn.disabled) return;
        select.value = btn.dataset.value;
        syncSelect(entry);
        closePanel(true);
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      btn.addEventListener('keydown', (e) => {
        const enabled = items.filter((b) => !b.disabled);
        const cur = enabled.indexOf(btn);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          enabled[(cur + 1) % enabled.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          enabled[(cur - 1 + enabled.length) % enabled.length]?.focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          enabled[0]?.focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          enabled[enabled.length - 1]?.focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closePanel(true);
        } else if (e.key === 'Tab') {
          closePanel(false);
        }
      });
    });

    select.addEventListener('change', () => syncSelect(entry));
    syncSelect(entry);
  }

  document.querySelectorAll('select[data-ui-select]').forEach(enhanceSelect);

  window.addEventListener('scroll', (e) => {
    if (e.target && e.target.closest && e.target.closest('.ui-select-menu__content')) return;
    enhancedSelects.forEach((entry) => {
      if (entry.panel.hidden) return;
      const r = entry.trigger.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) {
        entry.panel.hidden = true;
        entry.trigger.setAttribute('aria-expanded', 'false');
      } else {
        positionSelectPanel(entry.trigger, entry.panel);
      }
    });
  }, { passive: true, capture: true });

  window.addEventListener('resize', () => {
    enhancedSelects.forEach((entry) => {
      if (!entry.panel.hidden) positionSelectPanel(entry.trigger, entry.panel);
    });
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

  window.DSUI = { toast: showToast, closeAllMenus: closeAllMenus, syncSelects: syncAllSelects, syncSliders: syncAllSliders };
})();
