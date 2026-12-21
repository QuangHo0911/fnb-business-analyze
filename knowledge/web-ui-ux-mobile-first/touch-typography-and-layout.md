---
id: "touch-typography-and-layout"
title: "Touch, typography & layout trên mobile: vùng chạm, khoảng cách, cỡ chữ, độ dài dòng, vùng ngón cái, hover"
object_type: "guide"
domain: "web-ui-ux"
description: "Quy chuẩn thao tác chạm và chữ trên mobile: vùng chạm 48dp/44pt/1cm, khoảng cách 8px, padding icon, input ≥16px, độ dài dòng 50–75 ký tự, cầm máy một tay, không dựa vào hover."
when:
  - "Khi thiết kế nút, link, menu, form và typography scale cho mobile."
  - "Khi review lỗi chạm nhầm, chữ khó đọc hoặc iOS tự zoom ô nhập."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/google-android-touch-target.txt"
    sha256: "6eecb3c30f58cebc0647341b354aed74f54c9f92829a70d236093b45e0c8e3e9"
  - uri: "_evidence/webuiux-261219/sources/webdev-accessible-tap-targets.txt"
    sha256: "d29f63701807ad722f34ee46dccdfddcbff82b94cf81bb06677071c9dc16d978"
  - uri: "_evidence/webuiux-261219/sources/nng-touch-target-size.txt"
    sha256: "7c1282a56ec2096951c11ebcfe3b50f7d5abbaf456cbd23a2fd1527ba7ac3b7e"
  - uri: "_evidence/webuiux-261219/sources/apple-hig-accessibility.txt"
    sha256: "ab6e0e0e46252cb3d7886e3949dd7cf2dc2037bd0a5a7c2cd1c056ff7fbc1513"
  - uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    sha256: "391d4efb896114ee77cfa4bac1e5d8da0010f7abb794ebe041dc470717cdb0aa"
  - uri: "_evidence/webuiux-261219/sources/lighthouse-font-size.txt"
    sha256: "8bf224d427f5e8b72f89b8a6442a44473e44e761bfb938224ba0bc32148a8a39"
  - uri: "_evidence/webuiux-261219/sources/baymard-line-length.txt"
    sha256: "6b2fd3382f968b45c48f3999c2d91d29ad1f10911d499e4613481e5e25dbc952"
  - uri: "_evidence/webuiux-261219/sources/w3c-wcag22-recommendation.txt"
    sha256: "74f5531e0dc99f814e8cd5efc5892fb33df3bf2f7dea1d67e4e8b91cd00b9207"
  - uri: "_evidence/webuiux-261219/sources/mdn-media-hover.txt"
    sha256: "aedebd41d1e03cfc444707d61b050a33a574b96946b4aeda49cadec06e5c121c"
  - uri: "_evidence/webuiux-261219/sources/uxmatters-hold-mobile.txt"
    sha256: "0d2a6886fd485a1cc8f44de5ffd2364758a389165bbf57f994c6a9533c7b5fc7"
  - uri: "_evidence/webuiux-261219/sources/smashing-thumb-zone.txt"
    sha256: "da62966f577392a50f66e3693cd8df339f9f4851d0462531e1ada101a0057390"
  - uri: "_evidence/webuiux-261219/sources/mdn-mobile-accessibility-checklist.txt"
    sha256: "c8b111192eadffe9a159e04314379b958f7596b68ccca7dfca5a5f9590d77637"
link_types:
  - link_type: "cites"
    target_id: "claim-google-touch-target-48dp"
  - link_type: "cites"
    target_id: "claim-touch-targets-spaced-8px"
  - link_type: "cites"
    target_id: "claim-icon-padding-expands-target"
  - link_type: "cites"
    target_id: "claim-nng-touch-target-1cm"
  - link_type: "cites"
    target_id: "claim-fingertip-width"
  - link_type: "cites"
    target_id: "claim-apple-control-size-44-28"
  - link_type: "cites"
    target_id: "claim-apple-padding-12-24pt"
  - link_type: "cites"
    target_id: "claim-touch-targets-large-enough"
  - link_type: "cites"
    target_id: "claim-one-handed-use-49"
  - link_type: "cites"
    target_id: "claim-thumb-driven-75"
  - link_type: "cites"
    target_id: "claim-ios-input-zoom-under-16px"
  - link_type: "cites"
    target_id: "claim-legible-font-size-12px"
  - link_type: "cites"
    target_id: "claim-lighthouse-font-audit-removed"
  - link_type: "cites"
    target_id: "claim-wcag-resize-text-200"
  - link_type: "cites"
    target_id: "claim-wcag-text-spacing"
  - link_type: "cites"
    target_id: "claim-line-length-50-75"
  - link_type: "cites"
    target_id: "claim-hover-unreliable-on-touch"
  - link_type: "cites"
    target_id: "claim-coarse-pointer-query"
  - link_type: "cites"
    target_id: "claim-targets-big-then-spaced"
  - link_type: "cites"
    target_id: "claim-line-too-long-or-short"
  - link_type: "about"
    target_id: "std-material-design"
  - link_type: "about"
    target_id: "std-apple-hig"
  - link_type: "about"
    target_id: "std-wcag-22"
  - link_type: "depends-on"
    target_id: "mobile-first-responsive-foundations"
  - link_type: "cites"
    target_id: "claim-body-text-16px-minimum"
  - link_type: "cites"
    target_id: "claim-left-align-ltr-text"
---

## Purpose

Tài liệu này đưa ra **quy chuẩn thao tác chạm và typography trên mobile** cho website case study: kích thước và khoảng cách vùng chạm, cách nới vùng chạm của icon, cỡ chữ tối thiểu (kể cả ô nhập trên iOS), độ dài dòng, vùng ngón cái khi cầm máy một tay, và vì sao không được dựa vào hover.

## When to Use / When NOT

- **Dùng khi**: thiết kế nút, link, menu, form và thang chữ (type scale); khi review lỗi chạm nhầm, chữ khó đọc, iOS tự zoom ô nhập.
- **KHÔNG dùng khi**: cần quyết định một con số vùng chạm duy nhất và lý do (xem `touch-target-standards-comparison`), hay cần ngưỡng tương phản (xem `accessibility-wcag-22-essentials`).

## Core Knowledge Content

### 1. Vùng chạm

Google/Material khuyến nghị vùng chạm tối thiểu 48×48dp, cách nhau từ 8dp (khoảng 9mm vật lý); web.dev đưa ra cùng con số 48 device-independent pixels cho web.
<!-- ease:claim id=claim-google-touch-target-48dp -->

Các vùng chạm nên cách nhau khoảng 8px theo cả chiều ngang và dọc.
<!-- ease:claim id=claim-touch-targets-spaced-8px -->

Icon hiển thị 24px vẫn có thể dùng padding để nâng vùng chạm lên 48px mà không đổi kích thước nhìn thấy.
<!-- ease:claim id=claim-icon-padding-expands-target -->

NN/g dùng thước đo vật lý: phần tử tương tác phải tối thiểu 1cm × 1cm để chọn đủ nhanh và tránh chạm nhầm.
<!-- ease:claim id=claim-nng-touch-target-1cm -->

Lý do vật lý: đầu ngón tay trung bình rộng 1.6–2cm, vùng chạm của ngón cái tới 2.5cm.
<!-- ease:claim id=claim-fingertip-width -->

Apple HIG: kích thước control mặc định trên iOS/iPadOS là 44×44 pt, tối thiểu 28×28 pt.
<!-- ease:claim id=claim-apple-control-size-44-28 -->

Apple HIG còn coi khoảng cách quan trọng ngang kích thước: khoảng 12pt padding quanh phần tử có viền, khoảng 24pt cho phần tử không viền.
<!-- ease:claim id=claim-apple-padding-12-24pt -->

MDN checklist cho mobile cũng nhắc vùng chạm phải đủ lớn để thao tác.
<!-- ease:claim id=claim-touch-targets-large-enough -->

### 2. Cầm máy và vùng ngón cái

Theo nghiên cứu của Steven Hoober, 49% người dùng cầm điện thoại một tay, 36% cầm nâng (cradle) và 15% dùng hai tay.
<!-- ease:claim id=claim-one-handed-use-49 -->

Khoảng 75% thao tác trên điện thoại do ngón cái thực hiện (Clark), nên CTA chính và điều hướng thường dùng nên nằm trong vùng dễ với của ngón cái.
<!-- ease:claim id=claim-thumb-driven-75 -->

### 3. Cỡ chữ và căn lề

Chữ nội dung chính (body copy) nên có cỡ hiệu dụng tối thiểu 16px để đọc thoải mái.
<!-- ease:claim id=claim-body-text-16px-minimum -->

Safari iOS tự zoom vào ô nhập khi `font-size` của input nhỏ hơn 16px; đặt input ≥ 16px thay vì khóa zoom.
<!-- ease:claim id=claim-ios-input-zoom-under-16px -->

Chữ nhỏ hơn 12px khó đọc trên mobile; Lighthouse từng đánh trượt trang khi từ 40% chữ trở lên nhỏ hơn 12px.
<!-- ease:claim id=claim-legible-font-size-12px -->

Lưu ý: audit này đã bị gỡ khỏi Lighthouse 13, nên đừng coi "Lighthouse không báo" là bằng chứng chữ đủ lớn; hãy tự kiểm.
<!-- ease:claim id=claim-lighthouse-font-audit-removed -->

Với ngôn ngữ đọc từ trái sang phải (LTR), nên căn lề trái để mắt có điểm bắt đầu cố định ở mỗi dòng.
<!-- ease:claim id=claim-left-align-ltr-text -->

Layout phải chịu được phóng chữ 200% và giãn cách chữ theo WCAG (line-height 1.5), xem `accessibility-wcag-22-essentials`.
<!-- ease:claim id=claim-wcag-resize-text-200 -->
<!-- ease:claim id=claim-wcag-text-spacing -->

### 4. Độ dài dòng

Độ dài dòng tối ưu cho body text là 50–75 ký tự (USWDS gợi ý mục tiêu ~66 ký tự cho văn bản dài; WCAG 1.4.8 AAA đặt trần 80 ký tự).
<!-- ease:claim id=claim-line-length-50-75 -->

Derived: trên desktop, có thể đặt `max-width: 65ch` cho khối văn bản để giữ độ dài dòng nằm gọn trong ngưỡng 50–75 ký tự (66 ký tự mục tiêu).

### 5. Hover và loại con trỏ

Nhiều thiết bị mobile không thể hover hoặc chỉ giả lập hover bằng nhấn giữ bất tiện; media feature `hover` cho phép phát hiện điều này, nên mọi thông tin quan trọng (tooltip số liệu, menu) phải truy cập được bằng chạm.
<!-- ease:claim id=claim-hover-unreliable-on-touch -->

Dùng `@media (pointer: coarse)` để tăng vùng chạm cho mọi màn cảm ứng, thay vì đoán thiết bị theo bề rộng viewport.
<!-- ease:claim id=claim-coarse-pointer-query -->

## Failure Modes (Mandatory)

1. **Target nhỏ mà chỉ thêm khoảng cách**: target trước hết phải đủ lớn, sau đó mới đến khoảng cách.
<!-- ease:claim id=claim-targets-big-then-spaced -->
2. **Dòng quá dài hoặc quá ngắn**: dòng dài khiến mắt khó tìm đầu dòng kế; dòng ngắn phá nhịp đọc.
<!-- ease:claim id=claim-line-too-long-or-short -->
3. **Input 14px trên iOS**: trang tự zoom khi chạm vào ô nhập, sau đó người dùng phải zoom out thủ công.
4. **Thông tin chỉ có trong tooltip hover**: người dùng điện thoại không bao giờ thấy.
5. **Link chữ dày đặc trong đoạn văn** không có khoảng cách: dễ chạm nhầm.
