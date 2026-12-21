---
id: "ui-ux-defect-audit-checklist"
title: "Checklist audit lỗi UI/UX trước khi publish website case study (mobile-first)"
object_type: "guide"
domain: "web-ui-ux"
description: "Danh sách lỗi UI/UX phổ biến nhất có bằng chứng (WebAIM Million, W3C, Google, NN/g) và cách kiểm từng lỗi trước khi publish: zoom, cuộn ngang, contrast, alt, label, focus, CLS, lazy-load, vh, scroll-hijack, carousel."
when:
  - "Ngay trước khi publish hoặc merge bản website case study."
  - "Khi làm QA gate cho Stage 6 (web QA) của pipeline case study."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/webaim-million.txt"
    sha256: "b2c383f275053b6303fd55134bc6e8a227fba39441b6d7a49829ad6433cf15f5"
  - uri: "_evidence/webuiux-261219/sources/mdn-viewport-meta.txt"
    sha256: "b02b3333d08b334170dd3b129ad95c66fd4057fe6ecd2e50eb01d02286555e5e"
  - uri: "_evidence/webuiux-261219/sources/webdev-responsive-basics.txt"
    sha256: "1a08a1656e3ff0091309a4a142589b78a239f06a7633f843b32a5ab91221df1f"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-contrast-minimum.txt"
    sha256: "006a4a72c3aa5d12305eac798097d1b06e04685f45886c65ea83ec01233ceb16"
  - uri: "_evidence/webuiux-261219/sources/webaim-contrast.txt"
    sha256: "21175483634c618763cb6a114944d5993dd33f77f798618286f5bf03c6477a48"
  - uri: "_evidence/webuiux-261219/sources/webaim-alt-text.txt"
    sha256: "e43bf690e4f7cdc717e629c4f2b95b35420704866ba461b39f33431517088a5e"
  - uri: "_evidence/webuiux-261219/sources/nng-form-placeholders.txt"
    sha256: "d2fdb0a7305c0f11a05ef204b95f763e6712f1ba96bc3e3e63ef0737d2b14604"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-focus-not-obscured.txt"
    sha256: "099f743a515e8e2922b8e45cd96355db98a0300c30e3968e17f63baac091269c"
  - uri: "_evidence/webuiux-261219/sources/webdev-cls.txt"
    sha256: "54c9c1136f2882065c8a96a40eff772f7fccf8d70f11799313eedb53bd95a536"
  - uri: "_evidence/webuiux-261219/sources/webdev-lazy-loading-images.txt"
    sha256: "bf9dce4030c3661f3129ab72d52914e642e5acd71b1a68b4467265b108d155be"
  - uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    sha256: "aac4cf00423b876d395a1fb61e800d15f1ae38f77e0427202ee9598ce4254264"
  - uri: "_evidence/webuiux-261219/sources/nng-scrolljacking.txt"
    sha256: "ba95936979a2899ba9a56e736b004f21c46cf571bf3f20a0b99820b778fab1b8"
  - uri: "_evidence/webuiux-261219/sources/nng-carousels-mobile.txt"
    sha256: "8ad9b1b6753d876ce2f77b3e5dc21d293c4f37d31d458dd8f2a68a0894696ca2"
  - uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    sha256: "391d4efb896114ee77cfa4bac1e5d8da0010f7abb794ebe041dc470717cdb0aa"
  - uri: "_evidence/webuiux-261219/sources/baymard-line-length.txt"
    sha256: "6b2fd3382f968b45c48f3999c2d91d29ad1f10911d499e4613481e5e25dbc952"
  - uri: "_evidence/webuiux-261219/sources/nng-hamburger-menus.txt"
    sha256: "32a071908024ed9b803f1bf5bef125c959b240fc80458eb467ca6d0d9b8ea5df"
  - uri: "_evidence/webuiux-261219/sources/nng-mobile-tables.txt"
    sha256: "b7c7a22ff269665f0b82b5e8eed98249a3ae776dd4d94ee76b79f899da92a381"
  - uri: "_evidence/webuiux-261219/sources/lighthouse-font-size.txt"
    sha256: "8bf224d427f5e8b72f89b8a6442a44473e44e761bfb938224ba0bc32148a8a39"
  - uri: "_evidence/webuiux-261219/sources/nng-responsive-design-definition.txt"
    sha256: "c1cf45884e8c43fa4ab7cd3c61f508c07edb06982b32f520c10d3815b58c9316"
  - uri: "_evidence/webuiux-261219/sources/mdn-prefers-reduced-motion.txt"
    sha256: "0de4da7c7e45b3565ea910766fbbc27257986d2854c2d13764f71e20d4655388"
link_types:
  - link_type: "cites"
    target_id: "claim-webaim-95-9-fail"
  - link_type: "cites"
    target_id: "claim-webaim-six-categories-96"
  - link_type: "cites"
    target_id: "claim-webaim-low-contrast-83-9"
  - link_type: "cites"
    target_id: "claim-webaim-form-labels-33"
  - link_type: "cites"
    target_id: "claim-never-disable-zoom"
  - link_type: "cites"
    target_id: "claim-no-horizontal-scroll"
  - link_type: "cites"
    target_id: "claim-ios-input-zoom-under-16px"
  - link_type: "cites"
    target_id: "claim-avoid-vh-in-scrollytelling"
  - link_type: "cites"
    target_id: "claim-contrast-never-rounded"
  - link_type: "cites"
    target_id: "claim-alt-text-not-redundant"
  - link_type: "cites"
    target_id: "claim-placeholder-not-label"
  - link_type: "cites"
    target_id: "claim-sticky-layers-obscure-focus"
  - link_type: "cites"
    target_id: "claim-vestibular-motion-triggers"
  - link_type: "cites"
    target_id: "claim-line-too-long-or-short"
  - link_type: "cites"
    target_id: "claim-legible-font-size-12px"
  - link_type: "cites"
    target_id: "claim-layout-shift-harms"
  - link_type: "cites"
    target_id: "claim-no-lazy-load-lcp-image"
  - link_type: "cites"
    target_id: "claim-rwd-ships-same-code"
  - link_type: "cites"
    target_id: "claim-scroll-hijack-swipe"
  - link_type: "cites"
    target_id: "claim-avoid-steppers"
  - link_type: "cites"
    target_id: "claim-carousel-low-discoverability"
  - link_type: "cites"
    target_id: "claim-hidden-navigation-degrades"
  - link_type: "cites"
    target_id: "claim-forced-rotation-annoys"
  - link_type: "cites"
    target_id: "claim-rwd-not-cure-all"
  - link_type: "about"
    target_id: "std-wcag-22"
  - link_type: "about"
    target_id: "std-core-web-vitals"
  - link_type: "about"
    target_id: "std-viewport-meta-media-queries"
  - link_type: "about"
    target_id: "std-css-viewport-units"
  - link_type: "about"
    target_id: "std-nielsen-heuristics"
  - link_type: "depends-on"
    target_id: "mobile-first-responsive-foundations"
  - link_type: "depends-on"
    target_id: "accessibility-wcag-22-essentials"
  - link_type: "depends-on"
    target_id: "touch-typography-and-layout"
  - link_type: "depends-on"
    target_id: "performance-core-web-vitals"
  - link_type: "depends-on"
    target_id: "usability-heuristics-and-mobile-patterns"
  - link_type: "depends-on"
    target_id: "long-form-data-visual-essay-on-mobile"
  - link_type: "cites"
    target_id: "claim-dvh-resizes-during-scroll"
  - link_type: "cites"
    target_id: "claim-wcag-page-language"
  - link_type: "cites"
    target_id: "claim-body-text-16px-minimum"
---

## Purpose

Tài liệu này là **checklist QA trước khi publish website case study**, gom các lỗi UI/UX có bằng chứng là phổ biến nhất (WebAIM Million) và các failure mode từ W3C, Google, Mozilla, NN/g, The Pudding. Mỗi dòng có cách kiểm cụ thể để không phát hành với lỗi UX/UI đã biết.

## When to Use / When NOT

- **Dùng khi**: ngay trước khi publish hoặc merge website case study; khi làm QA gate cho bước web QA của pipeline.
- **KHÔNG dùng khi**: còn đang thiết kế từ đầu; khi đó đọc các tài liệu nền tảng trước (`mobile-first-responsive-foundations`, `accessibility-wcag-22-essentials`, `touch-typography-and-layout`, `performance-core-web-vitals`, `usability-heuristics-and-mobile-patterns`, `long-form-data-visual-essay-on-mobile`).

## Core Knowledge Content

### 1. Vì sao cần checklist

WebAIM Million 2026: 95.9% trang chủ có lỗi WCAG 2 phát hiện được tự động.
<!-- ease:claim id=claim-webaim-95-9-fail -->

96% lỗi phát hiện được rơi vào 6 nhóm: tương phản thấp, thiếu alt, thiếu label, link rỗng, nút rỗng, thiếu khai báo ngôn ngữ. Sửa đúng 6 nhóm này đã loại phần lớn lỗi.
<!-- ease:claim id=claim-webaim-six-categories-96 -->

Chữ tương phản thấp xuất hiện trên 83.9% trang chủ, lỗi phổ biến nhất.
<!-- ease:claim id=claim-webaim-low-contrast-83-9 -->

Một phần ba (33.1%) ô nhập trên trang chủ không có label đúng cách.
<!-- ease:claim id=claim-webaim-form-labels-33 -->

### 2. Checklist (kiểm ở 360px, 390px, 768px, 1280px và phóng 200%)

#### A. Khung trang & responsive

- [ ] Có `<meta name="viewport" content="width=device-width, initial-scale=1">`, không có `user-scalable=no` hay `maximum-scale=1`.
<!-- ease:claim id=claim-never-disable-zoom -->
- [ ] Không có cuộn ngang ở 320/360/390px (`document.documentElement.scrollWidth <= innerWidth`).
<!-- ease:claim id=claim-no-horizontal-scroll -->
- [ ] Ô nhập có `font-size` ≥ 16px (iOS không tự zoom).
<!-- ease:claim id=claim-ios-input-zoom-under-16px -->
- [ ] Không dùng `100vh` cho khối full màn hình hoặc bước scrollytelling; lưu ý `dvh` cũng có thể làm nội dung đổi kích thước khi cuộn (ưu tiên `svh` hoặc tính từ `innerHeight`).
<!-- ease:claim id=claim-avoid-vh-in-scrollytelling -->
<!-- ease:claim id=claim-dvh-resizes-during-scroll -->

#### B. Accessibility (6 nhóm lỗi WebAIM + focus)

- [ ] Tương phản chữ ≥ 4.5:1 (chữ lớn ≥ 3:1), đo bằng công cụ, không làm tròn.
<!-- ease:claim id=claim-contrast-never-rounded -->
- [ ] Mọi `<img>` có `alt`; ảnh trang trí `alt=""`; alt không lặp chữ xung quanh.
<!-- ease:claim id=claim-alt-text-not-redundant -->
- [ ] Mọi input có `<label>`; không dùng placeholder thay label.
<!-- ease:claim id=claim-placeholder-not-label -->
- [ ] Trang có khai báo thuộc tính `lang` trên `<html>` (WCAG 3.1.1).
<!-- ease:claim id=claim-wcag-page-language -->
- [ ] Không để link rỗng hoặc nút rỗng (thuộc 6 nhóm lỗi chiếm 96% tổng lỗi WebAIM).
<!-- ease:claim id=claim-webaim-six-categories-96 -->

Derived: với trang tiếng Việt dùng `<html lang="vi">`, và nút/link chỉ có icon cần tên truy cập rõ ràng (ví dụ `aria-label`).

- [ ] Focus nhìn thấy được và không bị sticky header/footer, cookie banner che.
<!-- ease:claim id=claim-sticky-layers-obscure-focus -->
- [ ] Animation tắt được qua `prefers-reduced-motion`; không có scale/pan lớn ép buộc.
<!-- ease:claim id=claim-vestibular-motion-triggers -->

#### C. Chạm & chữ

- [ ] Body text ≥ 16px, dài 50–75 ký tự mỗi dòng trên desktop; không dòng quá ngắn trên mobile.
<!-- ease:claim id=claim-body-text-16px-minimum -->
<!-- ease:claim id=claim-line-too-long-or-short -->
- [ ] Chữ nhỏ nhất ≥ 12px (Lighthouse 13 không còn kiểm, phải tự kiểm).
<!-- ease:claim id=claim-legible-font-size-12px -->

#### D. Hiệu năng

- [ ] Ảnh/biểu đồ có `width`/`height` hoặc `aspect-ratio`; CLS ≤ 0.1.
<!-- ease:claim id=claim-layout-shift-harms -->
- [ ] Ảnh hero/LCP không `loading="lazy"`; ảnh dưới màn hình đầu mới lazy.
<!-- ease:claim id=claim-no-lazy-load-lcp-image -->
- [ ] Không tải script/ảnh chỉ dành cho desktop lên mobile.
<!-- ease:claim id=claim-rwd-ships-same-code -->

#### E. Pattern & điều hướng

- [ ] Không scroll-hijack, không swipe thay scroll, không stepper bắt bấm.
<!-- ease:claim id=claim-scroll-hijack-swipe -->
<!-- ease:claim id=claim-avoid-steppers -->
- [ ] Không đặt nội dung chính trong carousel.
<!-- ease:claim id=claim-carousel-low-discoverability -->
- [ ] Điều hướng chính không bị giấu hoàn toàn sau hamburger.
<!-- ease:claim id=claim-hidden-navigation-degrades -->
- [ ] Bảng không bắt xoay ngang; có sticky header và tín hiệu cuộn ngang.
<!-- ease:claim id=claim-forced-rotation-annoys -->

#### F. Kiểm thử

- [ ] Đã test trên ít nhất một điện thoại thật qua mạng di động, không chỉ DevTools.
<!-- ease:claim id=claim-rwd-not-cure-all -->

## Failure Modes (Mandatory)

1. **Chỉ chạy công cụ tự động**: WebAIM chỉ đếm lỗi phát hiện được tự động, nên tỷ lệ tuân thủ thật còn thấp hơn; vẫn phải kiểm bằng mắt và bàn phím.
2. **Kiểm ở một bề rộng**: lỗi tràn ngang thường chỉ lộ ở 320–360px.
3. **Tin vào "Lighthouse xanh"**: Lighthouse 13 đã gỡ audit cỡ chữ; Lighthouse cũng không bắt được lỗi che focus hay alt thừa.
4. **Coi responsive là xong**: responsive không bảo đảm usability, xem mục F.
