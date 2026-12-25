/* ==========================================================================
   Highlands Coffee Visual Essay — Vanilla JS Interactive Engine
   All financial figures strictly reconciled 1-to-1 with Stage 3 CSVs.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. READING PROGRESS BAR
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressBar.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  function dsColor(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  const tocMenu = document.getElementById('toc-menu');
  const desktopMQ = window.matchMedia('(min-width: 64em)');
  const syncToc = function () {
    if (!tocMenu) return;
    if (desktopMQ.matches) tocMenu.setAttribute('open', '');
    else tocMenu.removeAttribute('open');
  };
  syncToc();
  desktopMQ.addEventListener('change', syncToc);
  document.querySelectorAll('.chapter-nav__link').forEach(function (a) {
    a.addEventListener('click', function () {
      document.querySelectorAll('.chapter-nav__link').forEach(function (l) { l.classList.remove('is-active'); });
      a.classList.add('is-active');
      if (!desktopMQ.matches && tocMenu) tocMenu.removeAttribute('open');
    });
  });

  // Scroll-spy for nav.chapter-nav links
  const navLinks = Array.from(document.querySelectorAll('.chapter-nav__link[href^="#"]'));
  const navTargets = navLinks
    .map(function (a) { return { link: a, el: document.querySelector(a.getAttribute('href')) }; })
    .filter(function (item) { return item.el; });
  function updateActiveNav() {
    const marker = window.scrollY + 140;
    let current = navTargets[0];
    navTargets.forEach(function (item) {
      if (item.el.getBoundingClientRect().top + window.scrollY <= marker) current = item;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && navTargets.length) {
      current = navTargets[navTargets.length - 1];
    }
    if (current) {
      navLinks.forEach(function (l) { l.classList.toggle('is-active', l === current.link); });
    }
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();


  /* ------------------------------------------------------------------------
     2. ACT 1: SAMPLE RECEIPT / PRICING TABS & (+) ANNOTATIONS
     ------------------------------------------------------------------------ */
  const RECEIPT_SAMPLES = {
    phin: {
      title: 'Mẫu 1: Phin Sữa Đá cỡ nhỏ tại quầy (Mỏ neo tâm lý 29k)',
      channel: 'Bán lẻ tại quầy · Dcorp R-Keeper POS',
      tax: 'MST 0309965814 · VAT 8% (Bkav eHoadon)',
      rows: [
        { name: 'Phin Sữa Đá cỡ S (niêm yết gồm VAT 8%)', val: '29.000 đ', highlight: false },
        { name: 'Thuế GTGT 8% tách ra theo NQ 204/2025', val: '-2.148 đ', highlight: false },
        { name: 'Chiết khấu khuyến mãi bình quân (6,0%)', val: '-1.611 đ', highlight: false },
        { name: 'Doanh thu thực nhận (Net Realization)', val: '25.241 đ', highlight: true },
        { name: 'Giá vốn cốt phin Cái Mép, sữa đặc và ly nắp', val: '-5.555 đ', highlight: false }
      ],
      kpis: [
        { num: '22,0%', cap: 'COGS lý thuyết cỡ S' },
        { num: '+34,5%', cap: 'Bước nhảy sang cỡ M (39k)' },
        { num: '78,0%', cap: 'Biên gộp lý thuyết cỡ S' }
      ]
    },
    tea: {
      title: 'Mẫu 2: Trà Sen Vàng cỡ vừa (Động cơ biên gộp 80,5%)',
      channel: 'Bán lẻ tại quầy · Khung giờ trưa và chiều',
      tax: 'MST 0309965814 · VAT 8% (Bkav eHoadon)',
      rows: [
        { name: 'Trà Sen Vàng cỡ M (niêm yết gồm VAT 8%)', val: '55.000 đ', highlight: false },
        { name: 'Thuế GTGT 8% tách ra theo NQ 204/2025', val: '-4.074 đ', highlight: false },
        { name: 'Chiết khấu khuyến mãi bình quân (6,0%)', val: '-3.056 đ', highlight: false },
        { name: 'Doanh thu thực nhận (Net Realization)', val: '47.870 đ', highlight: true },
        { name: 'Cốt trà ô long, sen, củ năng, kem và ly nắp', val: '-9.350 đ', highlight: false }
      ],
      kpis: [
        { num: '19,5%', cap: 'COGS lý thuyết Trà Sen Vàng' },
        { num: '80,5%', cap: 'Biên gộp lý thuyết cỡ M' },
        { num: '~33%', cap: 'Tỷ trọng nhóm Trà trong mix' }
      ]
    },
    app: {
      title: 'Mẫu 3: Đơn giao hàng ShopeeFood và GrabFood (Đệm giá +20%)',
      channel: 'Ứng dụng giao hàng · Kênh văn phòng',
      tax: 'MST 0309965814 · Đối soát T+1 đến T+3',
      rows: [
        { name: 'Giá niêm yết trên app (cao hơn quầy 15% đến 25%)', val: '108.000 đ', highlight: false },
        { name: 'Mã giảm giá đồng tài trợ và mua hai tặng một', val: '-18.000 đ', highlight: false },
        { name: 'Thuế GTGT 8% trên phần khách thanh toán', val: '-6.667 đ', highlight: false },
        { name: 'Doanh thu thuần giữ lại trước phí sàn', val: '83.333 đ', highlight: false },
        { name: 'Phí hoa hồng sàn (22,5% trên 90.000đ khách trả; dải 20–25%)', val: '-20.250 đ', highlight: false },
        { name: 'Thực thu sau phí sàn (thấp hơn quầy 16,6% đến 22,3%)', val: '63.083 đ', highlight: true }
      ],
      kpis: [
        { num: '+15–25%', cap: 'Mức nâng giá menu trên app' },
        { num: '77.700 đ', cap: 'Net AOV bình quân 983 quán' },
        { num: '6,65 tr', cap: 'Ước tính hóa đơn mỗi tháng' }
      ]
    }
  };

  function renderReceipt(key) {
    const data = RECEIPT_SAMPLES[key] || RECEIPT_SAMPLES.phin;
    const titleEl = document.getElementById('receipt-title');
    const metaEl = document.getElementById('receipt-meta');
    const rowsEl = document.getElementById('receipt-rows');
    const kpisEl = document.getElementById('receipt-kpis');
    if (!titleEl || !metaEl || !rowsEl || !kpisEl) return;

    titleEl.textContent = data.title;
    metaEl.innerHTML = '<span>' + data.channel + '</span><span>' + data.tax + '</span>';
    rowsEl.innerHTML = data.rows
      .map(function (r) {
        return (
          '<div class="receipt-row' +
          (r.highlight ? ' receipt-row--highlight' : '') +
          '"><span class="receipt-row__name">' +
          r.name +
          '</span><span class="receipt-row__val">' +
          r.val +
          '</span></div>'
        );
      })
      .join('');
    kpisEl.innerHTML = data.kpis
      .map(function (k) {
        return (
          '<div class="receipt-kpi"><span class="receipt-kpi__num">' +
          k.num +
          '</span><span class="receipt-kpi__cap">' +
          k.cap +
          '</span></div>'
        );
      })
      .join('');
  }

  const receiptTabs = Array.from(document.querySelectorAll('.receipt-tab'));
  receiptTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      receiptTabs.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderReceipt(btn.getAttribute('data-receipt'));
    });
  });
  renderReceipt('phin');

  const annotBtns = Array.from(document.querySelectorAll('.annot-btn'));
  annotBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('aria-controls');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;
      const willOpen = drawer.hasAttribute('hidden');
      annotBtns.forEach(function (other) {
        const oid = other.getAttribute('aria-controls');
        const od = oid ? document.getElementById(oid) : null;
        if (od) od.setAttribute('hidden', '');
        other.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        drawer.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. ACT 2: SEMANTIC DONUT / SUNBURST & MAD-LIBS VARIANT SWITCHER
     Reconciled 1-to-1 with highlands-coffee-consolidated-pnl.csv & unit-economics.csv
     ------------------------------------------------------------------------ */
  const DONUT_PROFILES = {
    consolidated: {
      title: 'Phân rã 100 đồng doanh thu thuần hợp nhất (506,0 tỷ/tháng)',
      sub: 'Q3/2026 Run-Rate · 1.117 quán + CPG',
      centerTop: '21,0%',
      centerSub: 'Company EBITDA',
      stats: [
        { val: '506,0 tỷ', lbl: 'Tổng DT thuần/tháng' },
        { val: '109,6 tỷ', lbl: 'Company EBITDA/tháng' },
        { val: '52,2 tỷ', lbl: 'Lãi ròng/tháng (10,3%)' }
      ],
      slices: [
        { id: 'cogs', label: 'Giá vốn và phân phối (COGS)', pct: 28.4, token: '--c-data-cogs' },
        { id: 'labor', label: 'Nhân sự cửa hàng (Loaded Labor)', pct: 15.7, token: '--c-data-labor' },
        { id: 'rent', label: 'Tiền thuê mặt bằng và CAM', pct: 17.2, token: '--c-data-rent' },
        { id: 'opex', label: 'OpEx cửa hàng và CPG khác', pct: 11.5, token: '--c-data-opex' },
        { id: 'da', label: 'Khấu hao cửa hàng và nhà máy', pct: 8.1, token: '--c-data-da' },
        { id: 'hq', label: 'Quản lý chung trụ sở (HQ G&A)', pct: 5.4, token: '--c-data-hq' },
        { id: 'ebit', label: 'Lợi nhuận hoạt động (EBIT)', pct: 14.2, token: '--c-data-ebit' }
      ]
    },
    v1: {
      title: 'Cấu trúc 100 đồng tại 1 quán Mặt phố và góc ngã tư (V1)',
      sub: '410 quán tự vận hành · 496,7 tr/tháng',
      centerTop: '17,9%',
      centerSub: 'Store EBIT (V1)',
      stats: [
        { val: '496,7 tr', lbl: 'DT thuần/quán/tháng' },
        { val: '92,0 tr', lbl: 'Store EBIT/tháng' },
        { val: '30,0 th', lbl: 'Hoàn vốn giản đơn (3,80 tỷ)' }
      ],
      slices: [
        { id: 'cogs', label: 'Giá vốn bán lẻ (COGS)', pct: 27.0, token: '--c-data-cogs' },
        { id: 'labor', label: 'Nhân sự đầy đủ (1,30x FT)', pct: 16.5, token: '--c-data-labor' },
        { id: 'rent', label: 'Tiền thuê ngã tư (95 tr)', pct: 19.1, token: '--c-data-rent' },
        { id: 'opex', label: 'OpEx kiểm soát được tại quán', pct: 11.2, token: '--c-data-opex' },
        { id: 'da', label: 'Khấu hao cửa hàng (38 tr)', pct: 7.7, token: '--c-data-da' },
        { id: 'ebit', label: 'Store EBIT giữ lại tại quán', pct: 17.9, token: '--c-data-ebit' }
      ]
    },
    v2: {
      title: 'Cấu trúc 100 đồng tại 1 quán Trung tâm thương mại (V2)',
      sub: '245 quán tự vận hành · 528,9 tr/tháng',
      centerTop: '18,2%',
      centerSub: 'Store EBIT (V2)',
      stats: [
        { val: '528,9 tr', lbl: 'DT thuần/quán/tháng' },
        { val: '99,6 tr', lbl: 'Store EBIT/tháng' },
        { val: '24,9 th', lbl: 'Hoàn vốn giản đơn (3,40 tỷ)' }
      ],
      slices: [
        { id: 'cogs', label: 'Giá vốn bán lẻ (nhiều Trà và Freeze)', pct: 26.2, token: '--c-data-cogs' },
        { id: 'labor', label: 'Nhân sự đầy đủ (giờ TTTM)', pct: 16.4, token: '--c-data-labor' },
        { id: 'rent', label: 'Thuê TTTM và chia sẻ DT (110 tr)', pct: 20.8, token: '--c-data-rent' },
        { id: 'opex', label: 'OpEx kiểm soát được tại quán', pct: 10.8, token: '--c-data-opex' },
        { id: 'da', label: 'Khấu hao cửa hàng (40 tr)', pct: 7.6, token: '--c-data-da' },
        { id: 'ebit', label: 'Store EBIT giữ lại tại quán', pct: 18.2, token: '--c-data-ebit' }
      ]
    },
    v3: {
      title: 'Cấu trúc 100 đồng tại Chân đế văn phòng và khu đô thị (V3)',
      sub: '230 quán tự vận hành · 393,1 tr/tháng',
      centerTop: '19,4%',
      centerSub: 'Store EBIT (V3)',
      stats: [
        { val: '393,1 tr', lbl: 'DT thuần/quán/tháng' },
        { val: '79,0 tr', lbl: 'Store EBIT/tháng' },
        { val: '23,5 th', lbl: 'Hoàn vốn giản đơn (2,50 tỷ)' }
      ],
      slices: [
        { id: 'cogs', label: 'Giá vốn bán lẻ (nhiều Phin và bánh)', pct: 27.8, token: '--c-data-cogs' },
        { id: 'labor', label: 'Nhân sự đầy đủ (ca sáng dày)', pct: 17.9, token: '--c-data-labor' },
        { id: 'rent', label: 'Thuê chân đế mềm hơn (64 tr)', pct: 16.3, token: '--c-data-rent' },
        { id: 'opex', label: 'OpEx kiểm soát được tại quán', pct: 11.0, token: '--c-data-opex' },
        { id: 'da', label: 'Khấu hao cửa hàng (30 tr)', pct: 7.6, token: '--c-data-da' },
        { id: 'ebit', label: 'Store EBIT giữ lại tại quán', pct: 19.4, token: '--c-data-ebit' }
      ]
    },
    v4: {
      title: 'Cấu trúc 100 đồng tại Flagship và Ki-ốt, Drive-Thru (V4)',
      sub: '98 quán tự vận hành · 416,3 tr/tháng',
      centerTop: '21,0%',
      centerSub: 'Store EBIT (V4)',
      stats: [
        { val: '416,3 tr', lbl: 'DT thuần/quán/tháng' },
        { val: '90,2 tr', lbl: 'Store EBIT/tháng' },
        { val: '22,3 th', lbl: 'Hoàn vốn giản đơn (2,65 tỷ)' }
      ],
      slices: [
        { id: 'cogs', label: 'Giá vốn bán lẻ (COGS)', pct: 27.3, token: '--c-data-cogs' },
        { id: 'labor', label: 'Nhân sự tinh gọn (ki-ốt 1–2 người)', pct: 17.9, token: '--c-data-labor' },
        { id: 'rent', label: 'Thuê bình quân Flagship và ki-ốt', pct: 15.6, token: '--c-data-rent' },
        { id: 'opex', label: 'OpEx kiểm soát được tại quán', pct: 10.6, token: '--c-data-opex' },
        { id: 'da', label: 'Khấu hao cửa hàng (31,7 tr)', pct: 7.6, token: '--c-data-da' },
        { id: 'ebit', label: 'Store EBIT giữ lại tại quán', pct: 21.0, token: '--c-data-ebit' }
      ]
    }
  };

  let currentDonutProfile = 'consolidated';
  let currentDonutFocus = null; // array of slice ids or null

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function describeArcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
    const p1 = polarToCartesian(cx, cy, rOuter, endAngle);
    const p2 = polarToCartesian(cx, cy, rOuter, startAngle);
    const p3 = polarToCartesian(cx, cy, rInner, startAngle);
    const p4 = polarToCartesian(cx, cy, rInner, endAngle);
    const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
    return [
      'M', p1.x.toFixed(2), p1.y.toFixed(2),
      'A', rOuter, rOuter, 0, largeArc, 0, p2.x.toFixed(2), p2.y.toFixed(2),
      'L', p3.x.toFixed(2), p3.y.toFixed(2),
      'A', rInner, rInner, 0, largeArc, 1, p4.x.toFixed(2), p4.y.toFixed(2),
      'Z'
    ].join(' ');
  }

  function renderDonut(profileKey, focusIds) {
    const profile = DONUT_PROFILES[profileKey] || DONUT_PROFILES.consolidated;
    const titleEl = document.getElementById('sunburst-title');
    const subEl = document.getElementById('sunburst-sub');
    const svgEl = document.getElementById('sunburst-svg');
    const legendEl = document.getElementById('sunburst-legend');
    const statsEl = document.getElementById('madlib-stats');
    if (!svgEl || !legendEl || !statsEl) return;

    if (titleEl) titleEl.textContent = profile.title;
    if (subEl) subEl.textContent = profile.sub;

    const total = profile.slices.reduce(function (s, item) {
      return s + item.pct;
    }, 0);
    let cursor = 0;
    const paths = [];
    profile.slices.forEach(function (sl) {
      const sweep = (sl.pct / total) * 360;
      const start = cursor + 0.6;
      const end = cursor + sweep - 0.6;
      cursor += sweep;
      const isDimmed = Array.isArray(focusIds) && focusIds.length > 0 && focusIds.indexOf(sl.id) === -1;
      const rOut = !isDimmed && focusIds ? 104 : 98;
      const d = describeArcPath(120, 120, rOut, 56, start, Math.max(start + 1, end));
      paths.push(
        '<path d="' +
          d +
          '" fill="' +
          dsColor(sl.token, 'currentColor') +
          '" opacity="' +
          (isDimmed ? '0.2' : '0.96') +
          '"></path>'
      );
    });

    svgEl.innerHTML =
      paths.join('') +
      '<text class="donut-center-val" x="120" y="116" text-anchor="middle" fill="' + dsColor('--ink', 'currentColor') + '">' +
      profile.centerTop +
      '</text>' +
      '<text class="donut-center-sub" x="120" y="135" text-anchor="middle" fill="' + dsColor('--ink-muted', 'currentColor') + '">' +
      profile.centerSub +
      '</text>';

    legendEl.innerHTML = profile.slices
      .map(function (sl) {
        const isFocused = Array.isArray(focusIds) && focusIds.indexOf(sl.id) !== -1;
        const isDimmed = Array.isArray(focusIds) && focusIds.length > 0 && !isFocused;
        return (
          '<div class="legend-item' +
          (isFocused ? ' is-focused' : '') +
          (isDimmed ? ' is-dimmed' : '') +
          '"><span class="legend-item__left"><span class="legend-swatch legend-swatch--' + sl.id + '"></span><span>' +
          sl.label +
          '</span></span><span class="legend-val">' +
          sl.pct.toFixed(1).replace('.', ',') +
          '%</span></div>'
        );
      })
      .join('');

    statsEl.innerHTML = profile.stats
      .map(function (st) {
        return (
          '<div class="stat-chip"><span class="stat-chip__val">' +
          st.val +
          '</span><span class="stat-chip__lbl">' +
          st.lbl +
          '</span></div>'
        );
      })
      .join('');
  }

  const madlibSelect = document.getElementById('madlib-variant');
  if (madlibSelect) {
    madlibSelect.addEventListener('change', function () {
      currentDonutProfile = madlibSelect.value;
      currentDonutFocus = null;
      renderDonut(currentDonutProfile, null);
    });
  }
  renderDonut('consolidated', null);

  /* ------------------------------------------------------------------------
     4. ACT 3: UNIT CHART (1 TILE = 10 STORES -> 1,117 STORES) & SCALE SIMULATOR
     ------------------------------------------------------------------------ */
  const VARIANT_META = {
    v1: {
      name: 'V1 Mặt phố và góc ngã tư',
      count: 410,
      tiles: 41,
      desc: '410 quán tự vận hành (36,7%). Doanh thu 496,7 tr/tháng, tiền thuê 19,1%, Store EBIT 17,9%, hoàn vốn giản đơn 30,0 tháng (tiền mặt ~38–48 tháng).'
    },
    v2: {
      name: 'V2 Trung tâm thương mại',
      count: 245,
      tiles: 25,
      desc: '245 quán tự vận hành (21,9%). Doanh thu cao nhất 528,9 tr/tháng nhờ Freeze và Trà, Store EBIT 18,2%, hoàn vốn giản đơn 24,9 tháng.'
    },
    v3: {
      name: 'V3 Chân đế văn phòng và khu đô thị',
      count: 230,
      tiles: 23,
      desc: '230 quán tự vận hành (20,6%). Giá thuê mềm 16,3%, Store EBIT đạt 19,4%, hoàn vốn giản đơn 23,5 tháng.'
    },
    v4: {
      name: 'V4 Flagship di sản và ki-ốt, Drive-Thru',
      count: 98,
      tiles: 10,
      desc: '98 quán tự vận hành (8,8%). Gồm quán thứ 1.000 tại 28 Thanh Niên và ki-ốt PVOil, Drive-Thru, Store EBIT 21,0%, hoàn vốn giản đơn 22,3 tháng.'
    },
    v5: {
      name: 'V5 Nhượng quyền chọn lọc VN và Philippines',
      count: 134,
      tiles: 13,
      desc: '134 quán nhượng quyền (12,0%). Mô hình tài sản nhẹ, mang về khoảng 16,0 tỷ/tháng phí bản quyền và cung ứng hạt rang mà không gánh CapEx.'
    }
  };

  const unitGridEl = document.getElementById('unit-grid');
  const unitInspectorEl = document.getElementById('unit-inspector');
  const unitFilterEl = document.getElementById('unit-filter');

  function buildUnitGrid() {
    if (!unitGridEl) return;
    const frag = document.createDocumentFragment();
    ['v1', 'v2', 'v3', 'v4', 'v5'].forEach(function (vk) {
      const m = VARIANT_META[vk];
      for (let i = 0; i < m.tiles; i++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'unit-cell unit-cell--' + vk;
        cell.setAttribute('data-variant', vk);
        cell.setAttribute('aria-label', m.name + ' (nhóm 10 quán)');
        cell.addEventListener('click', function () {
          if (unitInspectorEl) {
            unitInspectorEl.innerHTML = '<strong>' + m.name + ':</strong> ' + m.desc;
          }
        });
        frag.appendChild(cell);
      }
    });
    unitGridEl.innerHTML = '';
    unitGridEl.appendChild(frag);
  }

  function filterUnitGrid(filterVal) {
    if (!unitGridEl) return;
    const cells = Array.from(unitGridEl.querySelectorAll('.unit-cell'));
    cells.forEach(function (c) {
      const v = c.getAttribute('data-variant');
      let show = true;
      if (filterVal === 'owned') show = v !== 'v5';
      else if (filterVal === 'franchise') show = v === 'v5';
      else if (filterVal !== 'all') show = v === filterVal;
      c.classList.toggle('is-dimmed', !show);
    });
    if (unitInspectorEl) {
      if (filterVal === 'all') {
        unitInspectorEl.innerHTML =
          '<strong>Toàn hệ thống 1.117 cửa hàng (Q3/2026; 112 ô làm tròn bậc 10 = 1.120 vị trí hiển thị):</strong> 983 quán tự vận hành (88,0%) tạo 464,4 tỷ/tháng và 134 quán nhượng quyền (12,0%). Bấm vào từng ô để xem thông số.';
      } else if (filterVal === 'owned') {
        unitInspectorEl.innerHTML =
          '<strong>983 cửa hàng tự vận hành (88,0%):</strong> Doanh thu bình quân 472,5 tr/quán/tháng, Store EBITDA 26,2%, Store EBIT 18,5%.';
      } else if (filterVal === 'franchise') {
        unitInspectorEl.innerHTML = '<strong>' + VARIANT_META.v5.name + ':</strong> ' + VARIANT_META.v5.desc;
      } else if (VARIANT_META[filterVal]) {
        unitInspectorEl.innerHTML =
          '<strong>' + VARIANT_META[filterVal].name + ':</strong> ' + VARIANT_META[filterVal].desc;
      }
    }
  }

  buildUnitGrid();
  if (unitFilterEl) {
    unitFilterEl.addEventListener('change', function () {
      filterUnitGrid(unitFilterEl.value);
    });
  }

  /* Interactive Revenue Stress & Scale Simulator (aligned to Stage 3 Sensitivity Matrix) */
  const scaleRangeEl = document.getElementById('scale-range');
  const scaleRangeValEl = document.getElementById('scale-range-val');
  const simEbitdaEl = document.getElementById('sim-ebitda');
  const simEbitMarginEl = document.getElementById('sim-ebit-margin');
  const simFcfEl = document.getElementById('sim-fcf');

  function updateSimulator(revDeltaPct) {
    // Base Q3/2026 monthly model: Retail Rev = 464.42B, Non-retail = 41.58B, Total = 506.00B
    // Variable margin on retail revenue delta = 56.7% (100% - 27.0% COGS - 9.6% var labor - 6.7% var opex)
    const d = Number(revDeltaPct) || 0;
    const newRetail = 464.42 * (1 + d / 100);
    const newTotalRev = newRetail + 41.58;
    const deltaEbitda = (newRetail - 464.42) * 0.567;
    const newEbitda = 109.59 + deltaEbitda;
    const newEbit = 68.71 + deltaEbitda;
    const newEbitPct = (newEbit / newTotalRev) * 100;
    const newFcf = 32.6 + deltaEbitda * 0.8; // after 20% tax impact on OCF

    if (scaleRangeValEl) {
      scaleRangeValEl.textContent = (d > 0 ? '+' : '') + d + '% DT/quán (' + (472.45 * (1 + d / 100)).toFixed(0) + ' tr/th)';
    }
    if (simEbitdaEl) simEbitdaEl.textContent = newEbitda.toFixed(1).replace('.', ',') + ' tỷ';
    if (simEbitMarginEl) simEbitMarginEl.textContent = newEbitPct.toFixed(1).replace('.', ',') + '%';
    if (simFcfEl) simFcfEl.textContent = (newFcf >= 0 ? '+' : '') + newFcf.toFixed(1).replace('.', ',') + ' tỷ';
    if (window.DSUI && window.DSUI.syncSliders) window.DSUI.syncSliders();
  }

  if (scaleRangeEl) {
    scaleRangeEl.addEventListener('input', function () {
      updateSimulator(scaleRangeEl.value);
    });
    updateSimulator(0);
  }

  /* ------------------------------------------------------------------------
     5. SCROLLYTELLING INTERSECTION OBSERVER (STEPS 0 -> 10)
     ------------------------------------------------------------------------ */
  const steps = Array.from(document.querySelectorAll('.step[data-step]'));

  function activateStep(stepNum) {
    steps.forEach(function (s) {
      s.classList.toggle('is-active', s.getAttribute('data-step') === String(stepNum));
    });

    if (stepNum === 0) {
      renderReceipt('phin');
      receiptTabs.forEach(function (b) {
        const active = b.getAttribute('data-receipt') === 'phin';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    } else if (stepNum === 1) {
      renderReceipt('app');
      receiptTabs.forEach(function (b) {
        const active = b.getAttribute('data-receipt') === 'app';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    } else if (stepNum === 2) {
      currentDonutProfile = 'consolidated';
      currentDonutFocus = ['cogs'];
      if (madlibSelect) madlibSelect.value = 'consolidated';
      renderDonut('consolidated', ['cogs']);
    } else if (stepNum === 3) {
      currentDonutProfile = 'consolidated';
      currentDonutFocus = ['labor', 'rent'];
      if (madlibSelect) madlibSelect.value = 'consolidated';
      renderDonut('consolidated', ['labor', 'rent']);
    } else if (stepNum === 4) {
      currentDonutProfile = 'consolidated';
      currentDonutFocus = ['ebit'];
      if (madlibSelect) madlibSelect.value = 'consolidated';
      renderDonut('consolidated', ['ebit']);
    } else if (stepNum === 5) {
      currentDonutProfile = 'consolidated';
      currentDonutFocus = ['hq'];
      if (madlibSelect) madlibSelect.value = 'consolidated';
      renderDonut('consolidated', ['hq']);
    } else if (stepNum === 6) {
      if (unitFilterEl) unitFilterEl.value = 'all';
      filterUnitGrid('all');
      if (scaleRangeEl) scaleRangeEl.value = '0';
      updateSimulator(0);
    } else if (stepNum === 7) {
      if (unitFilterEl) unitFilterEl.value = 'owned';
      filterUnitGrid('owned');
      if (scaleRangeEl) scaleRangeEl.value = '-15';
      updateSimulator(-15);
    } else if (stepNum === 8) {
      if (unitFilterEl) unitFilterEl.value = 'all';
      filterUnitGrid('all');
      if (scaleRangeEl) scaleRangeEl.value = '0';
      updateSimulator(0);
    }

    if (window.DSUI) {
      if (window.DSUI.syncSelects) window.DSUI.syncSelects();
      if (window.DSUI.syncSliders) window.DSUI.syncSliders();
    }
  }

  if ('IntersectionObserver' in window && steps.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const sn = Number(entry.target.getAttribute('data-step'));
            if (!Number.isNaN(sn)) activateStep(sn);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.05 }
    );
    steps.forEach(function (s) {
      observer.observe(s);
    });
  }

  activateStep(0);
})();
