---
id: "accessibility-wcag-22-essentials"
title: "WCAG 2.2 cho website mobile-first: các ngưỡng bắt buộc (contrast, reflow, resize, target size, focus, motion, alt, label)"
object_type: "guide"
domain: "web-ui-ux"
description: "Các success criteria WCAG 2.2 mức A/AA bắt buộc cho website case study, kèm ngưỡng đo được (4.5:1, 3:1, 320 CSS px, 200%, 24×24 px) và cách kiểm."
when:
  - "Khi chọn bảng màu, cỡ chữ, nút và form cho website case study."
  - "Khi chạy accessibility audit trước khi publish."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/w3c-wcag22-recommendation.txt"
    sha256: "74f5531e0dc99f814e8cd5efc5892fb33df3bf2f7dea1d67e4e8b91cd00b9207"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-contrast-minimum.txt"
    sha256: "006a4a72c3aa5d12305eac798097d1b06e04685f45886c65ea83ec01233ceb16"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-reflow.txt"
    sha256: "bbe6553da69a7c360c834c7b97ae817dd771658ad12404e7f26c7fbba890ab53"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-target-size-minimum.txt"
    sha256: "99a5b9d0faa4f297a56a39b7e5227afa0c9995c6faca6f4d9ca8b7b2c9d3b89a"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-focus-not-obscured.txt"
    sha256: "099f743a515e8e2922b8e45cd96355db98a0300c30e3968e17f63baac091269c"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-content-on-hover-focus.txt"
    sha256: "c371de8e693c4a3b91ac3832abe2e22e436c67793b87c184ea1aeedc93f48d44"
  - uri: "_evidence/webuiux-261219/sources/w3c-new-in-wcag22.txt"
    sha256: "aacd2f0c62c82134db6666083c27b28d6a774f7ad81c3d26a40fe2a2e992170e"
  - uri: "_evidence/webuiux-261219/sources/webaim-contrast.txt"
    sha256: "21175483634c618763cb6a114944d5993dd33f77f798618286f5bf03c6477a48"
  - uri: "_evidence/webuiux-261219/sources/webaim-alt-text.txt"
    sha256: "e43bf690e4f7cdc717e629c4f2b95b35420704866ba461b39f33431517088a5e"
  - uri: "_evidence/webuiux-261219/sources/w3c-wai-forms-labels.txt"
    sha256: "ee957850b243ffd99b9042f91bcc7e4cca4241ee425f71d63109100d908889c0"
  - uri: "_evidence/webuiux-261219/sources/apple-hig-accessibility.txt"
    sha256: "ab6e0e0e46252cb3d7886e3949dd7cf2dc2037bd0a5a7c2cd1c056ff7fbc1513"
  - uri: "_evidence/webuiux-261219/sources/mdn-prefers-reduced-motion.txt"
    sha256: "0de4da7c7e45b3565ea910766fbbc27257986d2854c2d13764f71e20d4655388"
  - uri: "_evidence/webuiux-261219/sources/nng-web-form-design.txt"
    sha256: "4f3010316bd8c7b6d99b8d6eded48840c50536f2cdd5c5f65241ec1c0ec1f230"
  - uri: "_evidence/webuiux-261219/sources/nng-mobile-tables.txt"
    sha256: "b7c7a22ff269665f0b82b5e8eed98249a3ae776dd4d94ee76b79f899da92a381"
link_types:
  - link_type: "cites"
    target_id: "claim-wcag22-nine-new-criteria"
  - link_type: "cites"
    target_id: "claim-wcag22-parsing-removed"
  - link_type: "cites"
    target_id: "claim-wcag-contrast-minimum-4-5"
  - link_type: "cites"
    target_id: "claim-wcag-contrast-large-text-3-1"
  - link_type: "cites"
    target_id: "claim-large-text-size-in-px"
  - link_type: "cites"
    target_id: "claim-wcag-non-text-contrast-3-1"
  - link_type: "cites"
    target_id: "claim-apple-contrast-wcag-aa"
  - link_type: "cites"
    target_id: "claim-wcag-reflow-320"
  - link_type: "cites"
    target_id: "claim-reflow-two-dimensional-exceptions"
  - link_type: "cites"
    target_id: "claim-wcag-resize-text-200"
  - link_type: "cites"
    target_id: "claim-wcag-text-spacing"
  - link_type: "cites"
    target_id: "claim-wcag-target-size-minimum-24"
  - link_type: "cites"
    target_id: "claim-wcag-focus-visible"
  - link_type: "cites"
    target_id: "claim-wcag-focus-not-obscured"
  - link_type: "cites"
    target_id: "claim-hover-content-dismissible"
  - link_type: "cites"
    target_id: "claim-wcag-animation-from-interactions"
  - link_type: "cites"
    target_id: "claim-prefers-reduced-motion"
  - link_type: "cites"
    target_id: "claim-wcag-text-alternatives"
  - link_type: "cites"
    target_id: "claim-color-not-only-means"
  - link_type: "cites"
    target_id: "claim-wcag-link-purpose"
  - link_type: "cites"
    target_id: "claim-form-controls-need-labels"
  - link_type: "cites"
    target_id: "claim-contrast-never-rounded"
  - link_type: "cites"
    target_id: "claim-sticky-layers-obscure-focus"
  - link_type: "cites"
    target_id: "claim-vestibular-motion-triggers"
  - link_type: "cites"
    target_id: "claim-alt-text-not-redundant"
  - link_type: "cites"
    target_id: "claim-wcag-orientation-not-locked"
  - link_type: "about"
    target_id: "std-wcag-22"
  - link_type: "about"
    target_id: "std-apple-hig"
  - link_type: "depends-on"
    target_id: "mobile-first-responsive-foundations"
  - link_type: "cites"
    target_id: "claim-wcag-page-language"
---

## Purpose

Tài liệu này tổng hợp **các success criteria WCAG 2.2 mức A/AA mà một website case study mobile-first phải đạt**, kèm ngưỡng đo được để kiểm tra máy móc: tương phản, reflow ở 320 CSS px, phóng chữ 200%, giãn cách chữ, vùng chạm 24×24 px, focus, nội dung hover, chuyển động, text alternative, màu sắc, link và label. WCAG là chuẩn accessibility quốc tế của W3C; mức AA là ngưỡng tuân thủ phổ biến.

## When to Use / When NOT

- **Dùng khi**: chọn bảng màu, cỡ chữ, nút, form; khi chạy accessibility audit trước khi publish; khi cần một con số cụ thể để tranh luận thiết kế.
- **KHÔNG dùng khi**: cần chọn ngưỡng vùng chạm thực tế cho design system (xem `touch-target-standards-comparison`), hoặc cần hướng dẫn layout tổng thể (xem `mobile-first-responsive-foundations`).

## Core Knowledge Content

### 0. Phiên bản

WCAG 2.2 thêm 9 success criteria so với WCAG 2.1 (trong đó có 2.5.8 Target Size Minimum và 2.4.11 Focus Not Obscured).
<!-- ease:claim id=claim-wcag22-nine-new-criteria -->

Tiêu chí 4.1.1 Parsing đã lỗi thời và bị loại khỏi WCAG 2.2, nên không cần audit riêng tiêu chí này.
<!-- ease:claim id=claim-wcag22-parsing-removed -->

### 1. Tương phản màu

Derived: bảng tóm tắt các claim tương phản được trích dẫn ngay bên dưới.
| Tiêu chí | Mức | Ngưỡng |
| --- | --- | --- |
| 1.4.3 Contrast (Minimum) – chữ thường | AA | ≥ 4.5:1 |
| 1.4.3 – chữ lớn (≥ 24px, hoặc ≥ 18.67px đậm) | AA | ≥ 3:1 |
| 1.4.11 Non-text Contrast – icon, viền input, trạng thái UI | AA | ≥ 3:1 |

Chữ và ảnh chữ phải có độ tương phản tối thiểu 4.5:1 để người thị lực kém mức trung bình đọc được mà không cần công nghệ hỗ trợ.
<!-- ease:claim id=claim-wcag-contrast-minimum-4-5 -->

Chữ cỡ lớn chỉ cần 3:1.
<!-- ease:claim id=claim-wcag-contrast-large-text-3-1 -->

"Chữ lớn" theo WCAG là ≥ 18pt (24px) hoặc ≥ 14pt đậm (khoảng 18.67px).
<!-- ease:claim id=claim-large-text-size-in-px -->

Thành phần UI và đồ họa cần thiết để hiểu nội dung (icon, viền ô nhập, các đường trong biểu đồ) phải tương phản tối thiểu 3:1 với màu liền kề.
<!-- ease:claim id=claim-wcag-non-text-contrast-3-1 -->

Apple HIG cũng lấy các giá trị WCAG AA làm chuẩn tham chiếu cho tương phản, nên đây là ngưỡng chung giữa web và nền tảng.
<!-- ease:claim id=claim-apple-contrast-wcag-aa -->

### 2. Reflow, phóng chữ và giãn cách chữ

Nội dung cuộn dọc phải reflow ở bề rộng tương đương 320 CSS px (bằng viewport 1280px phóng 400%) mà không cần cuộn hai chiều; cách phổ biến là co về một cột.
<!-- ease:claim id=claim-wcag-reflow-320 -->

Ngoại lệ: nội dung cần bố cục hai chiều như bản đồ, sơ đồ, video, game và bảng dữ liệu được phép cuộn ngang trong vùng của nó.
<!-- ease:claim id=claim-reflow-two-dimensional-exceptions -->

Chữ phải phóng được tới 200% mà không mất nội dung hay chức năng (Apple HIG cũng khuyên hỗ trợ phóng chữ ít nhất 200%).
<!-- ease:claim id=claim-wcag-resize-text-200 -->

Layout không được vỡ khi người dùng đặt line-height 1.5, khoảng cách đoạn 2 lần, letter-spacing 0.12 lần và word-spacing 0.16 lần cỡ chữ (1.4.12 Text Spacing). Vì vậy tránh `height` cố định cho khối chữ.
<!-- ease:claim id=claim-wcag-text-spacing -->

### 3. Vùng chạm và focus

Vùng chạm của con trỏ tối thiểu 24×24 CSS px (2.5.8, AA); target nhỏ hơn vẫn đạt nếu vòng tròn đường kính 24px quanh nó không chạm target khác.
<!-- ease:claim id=claim-wcag-target-size-minimum-24 -->

Mọi giao diện thao tác bằng bàn phím phải có focus indicator nhìn thấy được (2.4.7, AA): không viết `outline: none` mà không thay thế.
<!-- ease:claim id=claim-wcag-focus-visible -->

Phần tử nhận focus không được bị nội dung do tác giả tạo che khuất hoàn toàn (2.4.11, AA).
<!-- ease:claim id=claim-wcag-focus-not-obscured -->

Nội dung hiện khi hover/focus (tooltip, submenu) phải tắt được mà không cần dời con trỏ hay focus, ví dụ bằng phím Escape (1.4.13, AA).
<!-- ease:claim id=claim-hover-content-dismissible -->

### 4. Chuyển động

Animation do tương tác kích hoạt phải tắt được, trừ khi thiết yếu (2.3.3, mức AAA nhưng là thực hành nên có).
<!-- ease:claim id=claim-wcag-animation-from-interactions -->

Dùng `@media (prefers-reduced-motion: reduce)` để phát hiện người dùng đã bật giảm chuyển động; Apple HIG yêu cầu khi đó giảm animation tự động/lặp lại như zoom, scale.
<!-- ease:claim id=claim-prefers-reduced-motion -->

### 5. Ảnh, màu, link, form

Mọi nội dung không phải chữ phải có text alternative tương đương mục đích; mọi `<img>` cần thuộc tính `alt`, kể cả `alt=""` cho ảnh trang trí.
<!-- ease:claim id=claim-wcag-text-alternatives -->

Không dùng màu làm phương tiện thị giác duy nhất để truyền đạt thông tin (1.4.1, A); ví dụ lỗi form phải có cả viền, chữ và icon chứ không chỉ đỏ.
<!-- ease:claim id=claim-color-not-only-means -->

Mục đích của link phải xác định được từ chữ của link hoặc ngữ cảnh (2.4.4, A): tránh "Xem thêm" lặp lại không ngữ cảnh.
<!-- ease:claim id=claim-wcag-link-purpose -->

Mọi form control (text field, checkbox, radio, dropdown) phải có label, thường bằng phần tử `<label for>`.
<!-- ease:claim id=claim-form-controls-need-labels -->

Ngôn ngữ mặc định của mỗi trang web phải xác định được bằng chương trình thông qua thuộc tính `lang` trên phần tử `<html>` (3.1.1, A).
<!-- ease:claim id=claim-wcag-page-language -->

## Failure Modes (Mandatory)

1. **Làm tròn tỷ lệ tương phản**: 4.499:1 không đạt 4.5:1; màu xám #777777 (4.47:1) rất phổ biến nhưng trượt.
<!-- ease:claim id=claim-contrast-never-rounded -->
2. **Sticky header/footer, cookie banner che phần tử đang focus**: dùng `scroll-padding` hoặc banner dạng modal.
<!-- ease:claim id=claim-sticky-layers-obscure-focus -->
3. **Animation lớn không có reduced-motion**: scale hoặc pan vật thể lớn có thể gây khó chịu cho người rối loạn tiền đình.
<!-- ease:claim id=claim-vestibular-motion-triggers -->
4. **Alt text thừa**: lặp chữ xung quanh hoặc mở đầu "Ảnh của...".
<!-- ease:claim id=claim-alt-text-not-redundant -->
5. **Khóa hướng màn hình** cho một bảng hay biểu đồ: vi phạm 1.3.4.
<!-- ease:claim id=claim-wcag-orientation-not-locked -->
