---
id: "long-form-data-visual-essay-on-mobile"
title: "Visual essay & dữ liệu dài trên mobile: scrollytelling, stack, bảng, biểu đồ, viewport units"
object_type: "guide"
domain: "web-ui-ux"
description: "Cách đưa visual essay kiểu The Pudding (scrollytelling, biểu đồ, bảng số liệu tài chính) lên mobile mà không vỡ: scroll hay stack, tránh stepper/scroll-hijack, không dùng vh, bảng 2 cột + sticky header."
when:
  - "Khi dựng phần scrollytelling, biểu đồ và bảng BCTC của case study trên mobile."
  - "Khi biểu đồ/bảng bị tràn, giật hoặc khó đọc trên điện thoại."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    sha256: "aac4cf00423b876d395a1fb61e800d15f1ae38f77e0427202ee9598ce4254264"
  - uri: "_evidence/webuiux-261219/sources/webdev-viewport-units.txt"
    sha256: "24d8824bb79fc45ae68fe0f272ce44cc137988606013551c56eb1fb894b665a4"
  - uri: "_evidence/webuiux-261219/sources/nng-mobile-tables.txt"
    sha256: "b7c7a22ff269665f0b82b5e8eed98249a3ae776dd4d94ee76b79f899da92a381"
  - uri: "_evidence/webuiux-261219/sources/nng-scrolljacking.txt"
    sha256: "ba95936979a2899ba9a56e736b004f21c46cf571bf3f20a0b99820b778fab1b8"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-reflow.txt"
    sha256: "bbe6553da69a7c360c834c7b97ae817dd771658ad12404e7f26c7fbba890ab53"
  - uri: "_evidence/webuiux-261219/sources/w3c-wcag22-recommendation.txt"
    sha256: "74f5531e0dc99f814e8cd5efc5892fb33df3bf2f7dea1d67e4e8b91cd00b9207"
  - uri: "_evidence/webuiux-261219/sources/mdn-prefers-reduced-motion.txt"
    sha256: "0de4da7c7e45b3565ea910766fbbc27257986d2854c2d13764f71e20d4655388"
  - uri: "_evidence/webuiux-261219/sources/mdn-media-hover.txt"
    sha256: "aedebd41d1e03cfc444707d61b050a33a574b96946b4aeda49cadec06e5c121c"
  - uri: "_evidence/webuiux-261219/sources/webdev-optimize-cls.txt"
    sha256: "b2f2b25e67fab116505abb3bf8385e059fbf74b337ce09d3fe6c8dd8f4fadb21"
link_types:
  - link_type: "cites"
    target_id: "claim-mobile-first-single-column-then-enhance"
  - link_type: "cites"
    target_id: "claim-scrolly-scroll-or-stack"
  - link_type: "cites"
    target_id: "claim-scrolly-keep-for-meaningful-transitions"
  - link_type: "cites"
    target_id: "claim-small-large-dynamic-viewport-units"
  - link_type: "cites"
    target_id: "claim-mobile-table-two-columns"
  - link_type: "cites"
    target_id: "claim-sticky-table-headers"
  - link_type: "cites"
    target_id: "claim-reflow-two-dimensional-exceptions"
  - link_type: "cites"
    target_id: "claim-horizontal-scroll-needs-signifier"
  - link_type: "cites"
    target_id: "claim-hover-unreliable-on-touch"
  - link_type: "cites"
    target_id: "claim-prefers-reduced-motion"
  - link_type: "cites"
    target_id: "claim-img-width-height-prevent-cls"
  - link_type: "cites"
    target_id: "claim-avoid-vh-in-scrollytelling"
  - link_type: "cites"
    target_id: "claim-avoid-steppers"
  - link_type: "cites"
    target_id: "claim-scroll-hijack-swipe"
  - link_type: "cites"
    target_id: "claim-forced-rotation-annoys"
  - link_type: "about"
    target_id: "std-css-viewport-units"
  - link_type: "about"
    target_id: "std-wcag-22"
  - link_type: "depends-on"
    target_id: "mobile-first-responsive-foundations"
  - link_type: "cites"
    target_id: "claim-mobile-table-scroll-or-cards"
  - link_type: "cites"
    target_id: "claim-table-numeric-right-align-and-scope"
  - link_type: "cites"
    target_id: "claim-mobile-chart-direct-to-legend"
  - link_type: "cites"
    target_id: "claim-mobile-chart-annotations-below"
  - link_type: "cites"
    target_id: "claim-dvh-resizes-during-scroll"
---

## Purpose

Tài liệu này hướng dẫn **đưa một visual essay kiểu The Pudding (scrollytelling, biểu đồ, bảng số liệu tài chính) lên mobile mà không vỡ**: chọn giữ scroll hay xếp chồng, tránh stepper và scroll-hijack, xử lý chiều cao viewport, thiết kế bảng số liệu trên màn hẹp.

## When to Use / When NOT

- **Dùng khi**: dựng phần scrollytelling, biểu đồ và bảng BCTC của case study; khi biểu đồ/bảng tràn, giật hoặc khó đọc trên điện thoại.
- **KHÔNG dùng khi**: trang chỉ là văn bản tĩnh (xem `mobile-first-responsive-foundations`), hoặc cần ngưỡng hiệu năng (xem `performance-core-web-vitals`).

## Core Knowledge Content

### 1. Bắt đầu từ mobile

Bắt đầu từ mobile buộc đội làm visual essay tinh giản trải nghiệm về phần thiết yếu, rồi xem desktop là bản nâng cấp.
<!-- ease:claim id=claim-mobile-first-single-column-then-enhance -->

### 2. Scroll hay stack

Trên mobile có hai lựa chọn: giữ dạng scrolly (biểu đồ dính, chữ cuộn qua) hoặc stack (chuỗi biểu đồ tĩnh xen giữa đoạn văn).
<!-- ease:claim id=claim-scrolly-scroll-or-stack -->

Chỉ giữ scroll khi chuyển cảnh thực sự mang nghĩa (thay đổi theo thời gian, chuyển động không gian); nếu từng bước hiểu được như biểu đồ độc lập, hoặc animation làm nặng máy, hãy stack.
<!-- ease:claim id=claim-scrolly-keep-for-meaningful-transitions -->

### 3. Chiều cao viewport

CSS có đơn vị viewport nhỏ (`svh`), lớn (`lvh`) và động (`dvh`) để xử lý thanh công cụ co giãn của trình duyệt mobile; dùng `svh` cho khối cần vừa khít màn hình lúc tải.
<!-- ease:claim id=claim-small-large-dynamic-viewport-units -->

### 4. Bảng số liệu trên màn hẹp

Với bảng chữ dài, màn mobile hẹp có thể chỉ hiển thị dễ đọc 2 cột; bảng số có thể nhiều cột hơn nếu cột hẹp.
<!-- ease:claim id=claim-mobile-table-two-columns -->

Trên màn hình nhỏ, cần chủ động chọn cách hiển thị bảng: cho cuộn ngang hoặc chuyển sang dạng thẻ/xếp chồng (cards/stacked) và lọc bớt cột phụ.
<!-- ease:claim id=claim-mobile-table-scroll-or-cards -->

Khi trình bày cột số liệu để so sánh, căn phải các con số trong ô bảng và gắn thuộc tính `scope` cho ô tiêu đề để công nghệ hỗ trợ phân biệt hàng và cột.
<!-- ease:claim id=claim-table-numeric-right-align-and-scope -->

Bảng dài hơn một màn hình cần header dính (`position: sticky`) để không mất ngữ cảnh.
<!-- ease:claim id=claim-sticky-table-headers -->

Bảng lớn được phép cuộn ngang trong vùng chứa của nó (ngoại lệ hai chiều của Reflow), nhưng phần trang còn lại vẫn phải reflow.
<!-- ease:claim id=claim-reflow-two-dimensional-exceptions -->

Khi cho cuộn ngang, phải cho thấy rõ còn dữ liệu bên ngoài mép bằng mũi tên hoặc cột bị cắt dở.
<!-- ease:claim id=claim-horizontal-scroll-needs-signifier -->

### 5. Biểu đồ và tương tác trên màn nhỏ

Khi xem trên mobile, biểu đồ đường nên chuyển từ ghi nhãn trực tiếp sang chú giải (legend) và xếp các nút chia sẻ theo chiều dọc để tiết kiệm bề ngang.
<!-- ease:claim id=claim-mobile-chart-direct-to-legend -->

Chú thích (annotation) trên biểu đồ ở màn hình nhỏ nên đánh số và chuyển xuống dưới biểu đồ để tránh chồng lấn hoặc bị cắt.
<!-- ease:claim id=claim-mobile-chart-annotations-below -->

Không giấu số liệu chính trong tooltip hover vì nhiều thiết bị cảm ứng không hover được; ghi nhãn trực tiếp hoặc cho chạm để xem.
<!-- ease:claim id=claim-hover-unreliable-on-touch -->

Animation chuyển cảnh phải tôn trọng `prefers-reduced-motion`.
<!-- ease:claim id=claim-prefers-reduced-motion -->

Giữ chỗ cho biểu đồ/ảnh bằng `width`/`height` hoặc `aspect-ratio` để chữ không nhảy khi biểu đồ render xong.
<!-- ease:claim id=claim-img-width-height-prevent-cls -->

## Failure Modes (Mandatory)

1. **Dùng `vh` cho bước scrollytelling**: thanh địa chỉ mobile co giãn làm đổi chiều cao viewport, khiến scroll trigger giật và khối 100vh tràn khỏi màn hình lúc tải.
<!-- ease:claim id=claim-avoid-vh-in-scrollytelling -->
2. **Lạm dụng `dvh` cho khối đang cuộn**: đơn vị viewport động không cố định kích thước nên có thể làm nội dung tự thay đổi kích thước ngay khi người dùng đang cuộn.
<!-- ease:claim id=claim-dvh-resizes-during-scroll -->
3. **Stepper (bấm "Tiếp" để xem bước sau)**: đi ngược mục tiêu của scrollytelling là không bắt người dùng click để mở nội dung.
<!-- ease:claim id=claim-avoid-steppers -->
4. **Swipe/tap thay scroll hoặc scrolljacking**: ghi đè hành vi cuộn mặc định.
<!-- ease:claim id=claim-scroll-hijack-swipe -->
5. **Bắt xoay ngang để xem bảng**: gây khó chịu, và khóa hướng màn hình vi phạm WCAG 1.3.4.
<!-- ease:claim id=claim-forced-rotation-annoys -->
