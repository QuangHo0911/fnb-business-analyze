/* ==========================================================================
   Zen Tea Biên Hòa — app.js (zero build step, zero hardcoded hex — DS-R11)
   Reads semantic chart colors from tokens.css via getComputedStyle().
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var DATA_URL = "data/reviews-curated.json";

  var state = {
    data: null,
    product: "tra-sua",
    pinnedSliceId: "pos",
    hoveredSliceId: null,
    posTab: "pos",
    discFilter: "all",
  };

  function tokenColor(name) {
    var val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return val || getComputedStyle(document.documentElement).getPropertyValue("--c-brand-accent").trim();
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
    }
    return node;
  }

  function formatPct(num) {
    return num.toFixed(1).replace(".", ",") + "%";
  }

  /* --- Progress bar, TOC mobile auto-close & Scrollspy --- */
  function initChrome() {
    var progressBar = document.getElementById("progress-bar");
    var tocMenu = document.getElementById("toc-menu");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".chapter-nav__link"));
    var sections = navLinks
      .map(function (a) {
        var id = (a.getAttribute("href") || "").replace(/^#/, "");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    var desktopMQ = window.matchMedia("(min-width: 64em)");
    function syncToc() {
      if (!tocMenu) return;
      if (desktopMQ.matches) tocMenu.setAttribute("open", "");
      else tocMenu.removeAttribute("open");
    }
    syncToc();
    if (desktopMQ.addEventListener) desktopMQ.addEventListener("change", syncToc);

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (!desktopMQ.matches && tocMenu && tocMenu.hasAttribute("open")) {
          tocMenu.removeAttribute("open");
        }
      });
    });

    function onScroll() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";

      var activeId = sections.length ? sections[0].id : "";
      var marker = window.scrollY + 120;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      });
      navLinks.forEach(function (a) {
        var matches = a.getAttribute("href") === "#" + activeId;
        a.classList.toggle("is-active", matches);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Component #1: Timeline --- */
  function renderTimeline(items) {
    var wrap = document.getElementById("timeline-chart");
    var tbody = document.getElementById("timeline-table-body");
    if (!wrap || !tbody) return;

    wrap.textContent = "";
    tbody.textContent = "";

    var track = el("div", "tl-track");
    var axis = el("span", "tl-axis");
    axis.setAttribute("aria-hidden", "true");
    track.appendChild(axis);

    items.forEach(function (item) {
      var itemNode = el("div", "tl-item tl-item--" + item.side + (item.isHero ? " is-hero" : ""));
      var card = el("div", "tl-node");

      var logoBox = el("div", "tl-logo");
      if (item.hasLogo && item.logo) {
        var img = document.createElement("img");
        img.src = item.logo;
        img.alt = "Logo " + item.name;
        img.width = 68;
        img.height = 36;
        img.loading = "lazy";
        logoBox.appendChild(img);
      } else {
        logoBox.appendChild(el("span", "tl-monogram", item.monogram));
      }

      var copy = el("div", "tl-copy");
      copy.appendChild(el("span", "tl-date", item.displayDate));
      copy.appendChild(el("span", "tl-name", item.name));
      copy.appendChild(el("span", "tl-meta", item.subDate || item.gap));

      card.appendChild(logoBox);
      card.appendChild(copy);

      var stem = el("span", "tl-stem");
      stem.setAttribute("aria-hidden", "true");
      var dot = el("span", "tl-dot");
      dot.setAttribute("aria-hidden", "true");

      itemNode.appendChild(card);
      itemNode.appendChild(stem);
      itemNode.appendChild(dot);
      track.appendChild(itemNode);

      // Accessible table fallback row
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", item.name));
      tr.appendChild(el("td", "", item.category));
      tr.appendChild(el("td", "u-num", item.fullDate));
      tr.appendChild(el("td", "", item.gap));
      tbody.appendChild(tr);
    });

    wrap.appendChild(track);
  }

  /* --- Component #2: Interactive Pie Chart (hover tooltip + click pin) --- */
  function arcPath(cx, cy, r, startAngle, endAngle) {
    var rad1 = (startAngle - 90) * (Math.PI / 180);
    var rad2 = (endAngle - 90) * (Math.PI / 180);
    var x1 = cx + r * Math.cos(rad1);
    var y1 = cy + r * Math.sin(rad1);
    var x2 = cx + r * Math.cos(rad2);
    var y2 = cy + r * Math.sin(rad2);
    var largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return [
      "M", cx.toFixed(2), cy.toFixed(2),
      "L", x1.toFixed(2), y1.toFixed(2),
      "A", r, r, 0, largeArc, 1, x2.toFixed(2), y2.toFixed(2),
      "Z",
    ].join(" ");
  }

  function showTooltip(slice, midAngleDeg, clientX, clientY) {
    var tip = document.getElementById("pie-tooltip");
    var wrap = document.getElementById("pie-canvas-wrap");
    if (!tip || !wrap) return;
    tip.textContent = "";

    var head = el("div", "pie-tooltip__head");
    head.appendChild(el("span", "pie-tooltip__title", slice.label));
    head.appendChild(el("span", "pie-tooltip__stat", slice.count + " lượt (" + formatPct(slice.pct) + ")"));
    tip.appendChild(head);

    tip.hidden = false;
    var rect = wrap.getBoundingClientRect();
    var tipW = tip.offsetWidth || 160;
    var tipH = tip.offsetHeight || 48;
    var x = clientX !== undefined ? (clientX - rect.left + 12) : (rect.width / 2 - tipW / 2);
    var y = clientY !== undefined ? (clientY - rect.top - tipH - 10) : 8;
    x = Math.max(0, Math.min(rect.width - tipW, x));
    y = Math.max(0, Math.min(rect.height - tipH, y));
    tip.style.left = x.toFixed(0) + "px";
    tip.style.top = y.toFixed(0) + "px";
    var panel = document.getElementById("pie-panel");
    if (panel) panel.classList.add("is-hovered");
  }

  function hideTooltip() {
    var tip = document.getElementById("pie-tooltip");
    if (tip) tip.hidden = true;
    var panel = document.getElementById("pie-panel");
    if (panel) panel.classList.remove("is-hovered");
  }

  function renderPiePanel(slice, productData, isHoverPreview) {
    var panel = document.getElementById("pie-panel");
    if (!panel) return;
    panel.textContent = "";

    panel.appendChild(el("span", "pie-panel__badge", isHoverPreview ? "Đang xem khi rê chuột" : "Đang ghim · chạm lát để đổi"));

    var head = el("div", "pie-panel__head");
    head.appendChild(el("h4", "pie-panel__title", productData.label + ": " + slice.label));
    head.appendChild(el("span", "pie-panel__stat", slice.count + " / " + productData.total + " lượt (" + formatPct(slice.pct) + ")"));
    panel.appendChild(head);

    panel.appendChild(el("p", "pie-panel__note", slice.denomNote));

    if (slice.reasons && slice.reasons.length) {
      var list = el("div", "reason-list");
      var fillColor = tokenColor(slice.colorToken);
      slice.reasons.forEach(function (r) {
        var row = el("div", "reason-row");
        var top = el("div", "reason-row__top");
        top.appendChild(el("span", "", r.label));
        top.appendChild(el("span", "reason-row__val", r.count + " lượt (" + formatPct(r.pct) + ")"));
        var track = el("div", "reason-bar");
        var fill = el("div", "reason-bar__fill");
        fill.style.width = Math.min(100, Math.max(r.pct > 0 ? 3 : 0, r.pct)).toFixed(1) + "%";
        fill.style.backgroundColor = fillColor;
        track.appendChild(fill);
        row.appendChild(top);
        row.appendChild(track);
        list.appendChild(row);
      });
      panel.appendChild(list);
    }

    if (slice.sample) {
      var q = el("blockquote", "pie-sample");
      q.textContent = "Trích dẫn mẫu ẩn danh: “" + slice.sample + "”";
      panel.appendChild(q);
    }
  }

  function renderPieChart() {
    var pData = state.data.pieCharts[state.product];
    var svg = document.getElementById("pie-svg");
    var legend = document.getElementById("pie-legend");
    var ratioEl = document.getElementById("pie-ratio");
    var ratioLbl = document.getElementById("pie-ratio-label");
    if (!svg || !legend || !pData) return;

    ratioEl.textContent = pData.ratioText;
    ratioLbl.textContent = pData.ratioLabel;
    svg.textContent = "";
    legend.textContent = "";
    hideTooltip();

    var hasPinned = pData.slices.some(function (s) { return s.id === state.pinnedSliceId; });
    if (!hasPinned) state.pinnedSliceId = pData.slices[0].id;

    var activeId = state.hoveredSliceId || state.pinnedSliceId;
    var cursorAngle = 0;
    var cx = 140;
    var cy = 140;
    var r = 114;

    pData.slices.forEach(function (slice) {
      var span = (slice.count / pData.total) * 360;
      var start = cursorAngle;
      var end = cursorAngle + span;
      var mid = start + span / 2;
      cursorAngle = end;

      var path = svgEl("path", {
        d: arcPath(cx, cy, r, start, end),
        class: "pie-slice" + (activeId && activeId !== slice.id ? " is-dimmed" : ""),
        fill: tokenColor(slice.colorToken),
        tabindex: "0",
        role: "button",
        "aria-label": slice.label + ": " + slice.count + " lượt (" + formatPct(slice.pct) + ")",
      });

      function activateHover(ev) {
        state.hoveredSliceId = slice.id;
        var midRad = (mid - 90) * (Math.PI / 180);
        path.style.transform = "translate(" + (Math.cos(midRad) * 6).toFixed(1) + "px," + (Math.sin(midRad) * 6).toFixed(1) + "px)";
        Array.prototype.slice.call(svg.querySelectorAll(".pie-slice")).forEach(function (p) {
          p.classList.toggle("is-dimmed", p !== path);
        });
        showTooltip(slice, mid, ev && ev.clientX, ev && ev.clientY);
        renderPiePanel(slice, pData, true);
      }

      function clearHover() {
        state.hoveredSliceId = null;
        path.style.transform = "";
        hideTooltip();
        var pinned = pData.slices.find(function (s) { return s.id === state.pinnedSliceId; }) || pData.slices[0];
        Array.prototype.slice.call(svg.querySelectorAll(".pie-slice")).forEach(function (p, i) {
          p.classList.toggle("is-dimmed", pData.slices[i].id !== pinned.id);
        });
        renderPiePanel(pinned, pData, false);
      }

      function pinSlice() {
        state.pinnedSliceId = slice.id;
        renderPieChart();
      }

      path.addEventListener("mouseenter", activateHover);
      path.addEventListener("mousemove", function (ev) {
        if (state.hoveredSliceId === slice.id) {
          showTooltip(slice, mid, ev.clientX, ev.clientY);
        }
      });
      path.addEventListener("mouseleave", clearHover);
      path.addEventListener("focus", activateHover);
      path.addEventListener("blur", clearHover);
      path.addEventListener("click", pinSlice);
      path.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pinSlice();
        }
      });

      if (slice.id === activeId) {
        var activeRad = (mid - 90) * (Math.PI / 180);
        path.style.transform = "translate(" + (Math.cos(activeRad) * 6).toFixed(1) + "px," + (Math.sin(activeRad) * 6).toFixed(1) + "px)";
      }
      svg.appendChild(path);

      // Percentage label inside larger slices (>= 10%)
      if (slice.pct >= 10) {
        var labelRad = (mid - 90) * (Math.PI / 180);
        var lx = cx + r * 0.58 * Math.cos(labelRad);
        var ly = cy + r * 0.58 * Math.sin(labelRad);
        var t = svgEl("text", {
          x: lx.toFixed(1),
          y: ly.toFixed(1),
          "text-anchor": "middle",
          "dominant-baseline": "middle",
          class: "pie-pct-label" + (slice.colorToken === "--c-data-rent" ? " pie-pct-label--light" : ""),
          "aria-hidden": "true",
        });
        t.textContent = Math.round(slice.pct) + "%";
        svg.appendChild(t);
      }

      var btn = el("button", "pie-legend__btn" + (slice.id === state.pinnedSliceId ? " is-active" : ""));
      btn.type = "button";
      var dot = el("span", "pie-legend__dot");
      dot.style.backgroundColor = tokenColor(slice.colorToken);
      btn.appendChild(dot);
      btn.appendChild(document.createTextNode(slice.label + " · " + slice.count + " (" + formatPct(slice.pct) + ")"));
      btn.addEventListener("click", function () {
        state.pinnedSliceId = slice.id;
        renderPieChart();
      });
      legend.appendChild(btn);
    });

    var current = pData.slices.find(function (s) { return s.id === activeId; }) || pData.slices[0];
    renderPiePanel(current, pData, Boolean(state.hoveredSliceId));
  }

  function renderPieTable(pieCharts) {
    var tbody = document.getElementById("pie-table-body");
    if (!tbody) return;
    tbody.textContent = "";
    Object.keys(pieCharts).forEach(function (k) {
      var p = pieCharts[k];
      p.slices.forEach(function (s) {
        var tr = document.createElement("tr");
        tr.appendChild(el("td", "", p.label));
        tr.appendChild(el("td", "", s.label));
        tr.appendChild(el("td", "num", String(s.count)));
        tr.appendChild(el("td", "num", formatPct(s.pct)));
        var detail = s.reasons && s.reasons.length
          ? s.reasons.slice(0, 3).map(function (r) { return r.label + " (" + r.count + ")"; }).join(", ")
          : s.denomNote;
        tr.appendChild(el("td", "", detail));
        tbody.appendChild(tr);
      });
    });
  }

  /* --- Component #3: Light Google Review Cards --- */
  function createLucideStar(filled) {
    var s = svgEl("svg", {
      viewBox: "0 0 24 24",
      class: "g-star " + (filled ? "g-star--filled" : "g-star--empty"),
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false",
    });
    s.appendChild(svgEl("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
      stroke: "currentColor",
    }));
    return s;
  }

  function buildReviewCard(r) {
    var card = el("article", "g-card");

    var head = el("div", "g-card__head");
    var avatar = el("div", "g-avatar");
    avatar.setAttribute("aria-hidden", "true");
    var userIcon = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: "20",
      height: "20",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false",
    });
    userIcon.appendChild(svgEl("circle", { cx: "12", cy: "8", r: "4" }));
    userIcon.appendChild(svgEl("path", { d: "M4 20c0-4 3.6-6 8-6s8 2 8 6" }));
    avatar.appendChild(userIcon);

    var authorWrap = el("div", "g-author-wrap");
    var sr = el("span", "u-sr-only", "Tên tác giả đã ẩn để bảo vệ quyền riêng tư");
    var blurName = el("span", "g-author-blur", "Người đánh giá ẩn danh");
    blurName.setAttribute("aria-hidden", "true");
    var metaParts = [];
    metaParts.push(r.isLocalGuide ? "Local Guide" : "Khách hàng");
    if (r.authorReviewCount) metaParts.push(r.authorReviewCount + " đánh giá");
    metaParts.push("CN " + r.branch);
    authorWrap.appendChild(sr);
    authorWrap.appendChild(blurName);
    authorWrap.appendChild(el("div", "g-meta", metaParts.join(" · ")));

    head.appendChild(avatar);
    head.appendChild(authorWrap);

    var ratingRow = el("div", "g-rating-row");
    var stars = el("div", "g-stars");
    stars.setAttribute("role", "img");
    stars.setAttribute("aria-label", r.rating + " trên 5 sao");
    for (var i = 1; i <= 5; i++) {
      stars.appendChild(createLucideStar(i <= r.rating));
    }
    ratingRow.appendChild(stars);
    ratingRow.appendChild(el("span", "g-date", r.date));

    var isLong = r.text.length > 220;
    var body = el("p", "g-body" + (isLong ? " is-clamped" : ""), r.text);

    card.appendChild(head);
    card.appendChild(ratingRow);
    card.appendChild(body);

    if (isLong) {
      var expandBtn = el("button", "g-expand", "Xem thêm");
      expandBtn.type = "button";
      expandBtn.setAttribute("aria-expanded", "false");
      expandBtn.addEventListener("click", function () {
        var expanded = expandBtn.getAttribute("aria-expanded") === "true";
        expandBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        body.classList.toggle("is-clamped", expanded);
        expandBtn.textContent = expanded ? "Xem thêm" : "Thu gọn";
      });
      card.appendChild(expandBtn);
    }

    return card;
  }

  function renderPosReviews() {
    var grid = document.getElementById("pos-reviews-grid");
    if (!grid || !state.data) return;
    grid.textContent = "";
    var list = state.data.reviews.filter(function (r) {
      return r.groups.indexOf(state.posTab) !== -1;
    });
    list.forEach(function (r) {
      grid.appendChild(buildReviewCard(r));
    });
  }

  function renderDiscReviews() {
    var grid = document.getElementById("disc-reviews-grid");
    if (!grid || !state.data) return;
    grid.textContent = "";
    var list = state.data.reviews.filter(function (r) {
      if (r.groups.indexOf("discovery") === -1) return false;
      if (state.discFilter === "high") return r.rating >= 4;
      if (state.discFilter === "low") return r.rating <= 3;
      return true;
    });
    list.forEach(function (r) {
      grid.appendChild(buildReviewCard(r));
    });
  }

  /* --- Bar Chart: All-Time Star Distribution (n = 2,831) --- */
  function renderAllTimeStars(dist) {
    var bars = document.getElementById("alltime-bars");
    if (!bars || !dist) return;
    bars.textContent = "";

    dist.bars.forEach(function (b) {
      var row = el("div", "mr-row");
      row.appendChild(el("span", "", b.label));
      var track = el("div", "mr-track");
      var fill = el("div", "mr-fill");
      fill.style.width = b.pct.toFixed(1) + "%";
      fill.style.backgroundColor = tokenColor(b.colorToken);
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el("span", "mr-val", b.count.toLocaleString("vi-VN") + " (" + formatPct(b.pct) + ")"));
      bars.appendChild(row);
    });
  }

  function bindTabs() {
    Array.prototype.slice.call(document.querySelectorAll("[data-product]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.product = btn.getAttribute("data-product");
        state.pinnedSliceId = "pos";
        state.hoveredSliceId = null;
        Array.prototype.slice.call(document.querySelectorAll("[data-product]")).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderPieChart();
      });
    });

    Array.prototype.slice.call(document.querySelectorAll("[data-pos-tab]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.posTab = btn.getAttribute("data-pos-tab");
        Array.prototype.slice.call(document.querySelectorAll("[data-pos-tab]")).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderPosReviews();
      });
    });

    Array.prototype.slice.call(document.querySelectorAll("[data-disc-filter]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.discFilter = btn.getAttribute("data-disc-filter");
        Array.prototype.slice.call(document.querySelectorAll("[data-disc-filter]")).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderDiscReviews();
      });
    });
  }

  initChrome();
  bindTabs();

  fetch(DATA_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (json) {
      state.data = json;
      renderTimeline(json.timeline);
      renderPieChart();
      renderPieTable(json.pieCharts);
      renderPosReviews();
      renderDiscReviews();
      renderAllTimeStars(json.allTimeStars);
    })
    .catch(function () {
      var panel = document.getElementById("pie-panel");
      if (panel) panel.textContent = "Không tải được dữ liệu cục bộ. Vui lòng mở qua máy chủ HTTP.";
    });
})();
