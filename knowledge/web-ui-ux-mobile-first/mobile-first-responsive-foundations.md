---
id: "mobile-first-responsive-foundations"
title: "Nền tảng Mobile-first & Responsive: viewport, breakpoint theo nội dung, layout và ảnh fluid"
object_type: "concept"
domain: "web-ui-ux"
description: "Định nghĩa mobile-first và responsive web design theo chuẩn ngành: thẻ meta viewport, cấm khóa zoom, breakpoint theo nội dung bằng đơn vị tương đối, ảnh fluid và responsive images, ưu tiên nội dung, progressive enhancement, test thiết bị thật."
when:
  - "Khi bắt đầu dựng khung HTML/CSS cho website case study và cần chọn cách tiếp cận layout mobile-first."
  - "Khi review một trang bị cuộn ngang, chữ bé hoặc bị thu nhỏ trên điện thoại."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/webdev-responsive-basics.txt"
    sha256: "1a08a1656e3ff0091309a4a142589b78a239f06a7633f843b32a5ab91221df1f"
  - uri: "_evidence/webuiux-261219/sources/mdn-viewport-meta.txt"
    sha256: "b02b3333d08b334170dd3b129ad95c66fd4057fe6ecd2e50eb01d02286555e5e"
  - uri: "_evidence/webuiux-261219/sources/mdn-responsive-design.txt"
    sha256: "3faca930c6cc609a0801f8faddbb5e8e373565b1125efe33be9de92b1e90bbe3"
  - uri: "_evidence/webuiux-261219/sources/nng-responsive-design-definition.txt"
    sha256: "c1cf45884e8c43fa4ab7cd3c61f508c07edb06982b32f520c10d3815b58c9316"
  - uri: "_evidence/webuiux-261219/sources/mdn-responsive-images.txt"
    sha256: "4953d9939ae0e90a5ceedbcaabb4d2fceb3980510cc4f667216059b0922b3f37"
  - uri: "_evidence/webuiux-261219/sources/govuk-browsers-devices.txt"
    sha256: "462c1ab4f5c6e12c56cfb4a8a282e15e0d6bf3c39970ba296f9dbb4435cfa228"
  - uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    sha256: "391d4efb896114ee77cfa4bac1e5d8da0010f7abb794ebe041dc470717cdb0aa"
  - uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    sha256: "aac4cf00423b876d395a1fb61e800d15f1ae38f77e0427202ee9598ce4254264"
  - uri: "_evidence/webuiux-261219/sources/w3c-wcag22-recommendation.txt"
    sha256: "74f5531e0dc99f814e8cd5efc5892fb33df3bf2f7dea1d67e4e8b91cd00b9207"
link_types:
  - link_type: "cites"
    target_id: "claim-viewport-meta-width-device-width"
  - link_type: "cites"
    target_id: "claim-never-disable-zoom"
  - link_type: "cites"
    target_id: "claim-mobile-first-single-column-then-enhance"
  - link_type: "cites"
    target_id: "claim-rwd-elements-reshuffle"
  - link_type: "cites"
    target_id: "claim-content-prioritization"
  - link_type: "cites"
    target_id: "claim-breakpoints-relative-units"
  - link_type: "cites"
    target_id: "claim-breakpoint-where-content-breaks"
  - link_type: "cites"
    target_id: "claim-no-horizontal-scroll"
  - link_type: "cites"
    target_id: "claim-fluid-images-max-width-100"
  - link_type: "cites"
    target_id: "claim-wcag-orientation-not-locked"
  - link_type: "cites"
    target_id: "claim-responsive-images-save-bandwidth"
  - link_type: "cites"
    target_id: "claim-srcset-sizes"
  - link_type: "cites"
    target_id: "claim-progressive-enhancement"
  - link_type: "cites"
    target_id: "claim-test-real-devices-networks"
  - link_type: "cites"
    target_id: "claim-rwd-not-cure-all"
  - link_type: "about"
    target_id: "std-viewport-meta-media-queries"
  - link_type: "about"
    target_id: "std-wcag-22"
---

## Purpose

Tài liệu này trả lời câu hỏi: **dựng khung một website case study theo hướng mobile-first và responsive thế nào cho đúng chuẩn ngành**, để trang hiển thị đúng ngay trên điện thoại rồi mới nâng cấp lên tablet/desktop. Nội dung bao gồm thẻ meta viewport, quy tắc zoom, cách đặt breakpoint, layout và ảnh fluid, responsive images, ưu tiên nội dung, progressive enhancement và kiểm thử trên thiết bị thật.

## When to Use / When NOT

- **Dùng khi**: bắt đầu viết `index.html`/`styles.css` cho một case study (ví dụ visual essay F&B); khi review một trang bị cuộn ngang, chữ bị thu nhỏ hoặc layout vỡ trên điện thoại.
- **KHÔNG dùng khi**: cần ngưỡng accessibility cụ thể (xem `accessibility-wcag-22-essentials`), cần quy chuẩn vùng chạm và cỡ chữ (xem `touch-typography-and-layout`), cần ngân sách hiệu năng (xem `performance-core-web-vitals`) hoặc cần checklist QA trước khi publish (xem `ui-ux-defect-audit-checklist`).

## Core Knowledge Content

### 1. Thẻ meta viewport là điều kiện bắt buộc

Mọi trang tối ưu đa thiết bị phải có `<meta name="viewport" content="width=device-width, initial-scale=1">` trong `<head>`. Nếu thiếu thẻ này, trình duyệt mobile render trang trong một viewport ảo rộng cỡ desktop (khoảng 980px) rồi thu nhỏ cả trang lại, khiến chữ bé và người dùng phải zoom để đọc.
<!-- ease:claim id=claim-viewport-meta-width-device-width -->

**Không bao giờ khóa zoom.** Đặt `user-scalable=no` (hoặc `maximum-scale=1` để chặn zoom) ngăn người thị lực kém đọc nội dung; WCAG yêu cầu tối thiểu phóng được 2x. Chặn zoom chỉ để iOS khỏi tự phóng ô input là một "thảm họa accessibility": hãy để input có `font-size` ≥ 16px thay vào đó.
<!-- ease:claim id=claim-never-disable-zoom -->

### 2. Mobile-first: một cột trước, nâng cấp sau

Cách làm chuẩn là dựng layout một cột cho màn hẹp trước, sau đó dùng media query `min-width` để thêm layout nhiều cột khi màn hình đủ rộng. Thứ tự này buộc đội thiết kế tinh giản trải nghiệm về phần thiết yếu, xem desktop là bản nâng cấp.
<!-- ease:claim id=claim-mobile-first-single-column-then-enhance -->

Trong responsive design, các phần tử sắp xếp lại khi viewport thay đổi: 3 cột trên desktop có thể thành 2 cột trên tablet và 1 cột trên điện thoại, dựa trên lưới tỷ lệ (proportion-based grid).
<!-- ease:claim id=claim-rwd-elements-reshuffle -->

Ưu tiên nội dung (content prioritization) là yếu tố then chốt: màn hình nhỏ hiển thị ít nội dung hơn nhiều khi chưa cuộn, nên thông điệp chính của case study (ví dụ con số doanh thu, kết luận) phải nằm trong màn hình đầu tiên.
<!-- ease:claim id=claim-content-prioritization -->

### 3. Breakpoint theo nội dung, bằng đơn vị tương đối

Khai báo breakpoint bằng đơn vị tương đối (`em`/`rem`), không bằng kích thước tuyệt đối của một thiết bị cụ thể; nội dung không được phụ thuộc vào một bề rộng viewport cụ thể để hiển thị tốt.
<!-- ease:claim id=claim-breakpoints-relative-units -->

Đặt breakpoint tại điểm nội dung bắt đầu trông tệ: khi dòng chữ quá dài thì chia cột, khi một hộp bị bóp còn hai chữ mỗi dòng thì đổi layout.
<!-- ease:claim id=claim-breakpoint-where-content-breaks -->

Derived: gợi ý triển khai suy ra từ hai claim trên (không phải trích dẫn): khởi đầu với CSS không media query cho 320–480px, thêm `@media (min-width: 40em)` và `@media (min-width: 64em)` chỉ khi nội dung thực sự cần.

### 4. Không cuộn ngang, ảnh fluid

Người dùng quen cuộn dọc chứ không cuộn ngang; bắt cuộn ngang hay zoom out để xem trang là trải nghiệm kém.
<!-- ease:claim id=claim-no-horizontal-scroll -->

Mọi ảnh nên có `max-width: 100%` để co theo container và không làm trang tràn ngang.
<!-- ease:claim id=claim-fluid-images-max-width-100 -->

Không khóa hướng màn hình: WCAG 1.3.4 (AA) yêu cầu nội dung dùng được ở cả chiều dọc lẫn ngang, trừ khi hướng đó là thiết yếu.
<!-- ease:claim id=claim-wcag-orientation-not-locked -->

### 5. Responsive images

Nhúng ảnh lớn dành cho desktop lên điện thoại làm lãng phí băng thông của người dùng mobile.
<!-- ease:claim id=claim-responsive-images-save-bandwidth -->

Dùng `srcset` (tập ảnh và kích thước mỗi ảnh) cùng `sizes` để trình duyệt tự chọn file phù hợp với khe hiển thị; dùng `<picture>` khi cần art direction (crop khác cho màn hẹp).
<!-- ease:claim id=claim-srcset-sizes -->

### 6. Progressive enhancement và kiểm thử thật

Dùng progressive enhancement để trang có cơ hội hoạt động tốt nhất cho đa số người dùng: HTML đọc được trước, CSS và JavaScript là lớp nâng cấp.
<!-- ease:claim id=claim-progressive-enhancement -->

Phải test responsive ngoài văn phòng, trên điện thoại thật và mạng chập chờn, không chỉ trên kết nối tốc độ cao hay DevTools.
<!-- ease:claim id=claim-test-real-devices-networks -->

## Failure Modes (Mandatory)

1. **Tưởng responsive là đủ**: responsive chỉ là công cụ, không bảo đảm trải nghiệm dùng được; vẫn phải chăm chút nội dung, thiết kế và hiệu năng trên từng thiết bị.
<!-- ease:claim id=claim-rwd-not-cure-all -->
2. **Khóa zoom để "cho gọn"** bằng `user-scalable=no`: vi phạm accessibility, xem mục 1.
3. **Breakpoint theo tên thiết bị** (`iphone-14`, `ipad`): vỡ khi thiết bị mới ra đời; luôn đặt theo nội dung.
4. **Phần tử bề rộng cố định** (ảnh, bảng, `width: 600px`) làm trang cuộn ngang ở 320–390px.
5. **Thiếu thẻ meta viewport**: toàn bộ trang bị thu nhỏ như bản desktop.
