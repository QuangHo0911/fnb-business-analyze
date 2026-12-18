---
id: "usability-heuristics-and-mobile-patterns"
title: "Usability heuristics & pattern mobile: 10 heuristics Nielsen, mẫu quét F, điều hướng, form, carousel, scrolljacking"
object_type: "concept"
domain: "web-ui-ux"
description: "Nguyên tắc usability nền tảng (Nielsen 10 heuristics) và bằng chứng NN/g về đọc lướt, điều hướng ẩn/hiện, form, carousel và scrolljacking trên mobile."
when:
  - "Khi thiết kế cấu trúc thông tin, điều hướng và form của website case study."
  - "Khi chạy heuristic evaluation trước usability test."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/nng-ten-heuristics.txt"
    sha256: "dda6e518d73073798ffc353d398480dd28acea0b3b079511121485b028d09bf9"
  - uri: "_evidence/webuiux-261219/sources/nng-f-shaped-pattern.txt"
    sha256: "90bf1a86993e9dc1315f0fd62f385e1d197dc190594a60d2a820394c2bb6a06f"
  - uri: "_evidence/webuiux-261219/sources/nng-hamburger-menus.txt"
    sha256: "32a071908024ed9b803f1bf5bef125c959b240fc80458eb467ca6d0d9b8ea5df"
  - uri: "_evidence/webuiux-261219/sources/nng-web-form-design.txt"
    sha256: "4f3010316bd8c7b6d99b8d6eded48840c50536f2cdd5c5f65241ec1c0ec1f230"
  - uri: "_evidence/webuiux-261219/sources/nng-form-placeholders.txt"
    sha256: "d2fdb0a7305c0f11a05ef204b95f763e6712f1ba96bc3e3e63ef0737d2b14604"
  - uri: "_evidence/webuiux-261219/sources/nng-carousels-mobile.txt"
    sha256: "8ad9b1b6753d876ce2f77b3e5dc21d293c4f37d31d458dd8f2a68a0894696ca2"
  - uri: "_evidence/webuiux-261219/sources/nng-scrolljacking.txt"
    sha256: "ba95936979a2899ba9a56e736b004f21c46cf571bf3f20a0b99820b778fab1b8"
  - uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    sha256: "aac4cf00423b876d395a1fb61e800d15f1ae38f77e0427202ee9598ce4254264"
  - uri: "_evidence/webuiux-261219/sources/w3c-wai-forms-labels.txt"
    sha256: "ee957850b243ffd99b9042f91bcc7e4cca4241ee425f71d63109100d908889c0"
link_types:
  - link_type: "cites"
    target_id: "claim-nielsen-10-heuristics"
  - link_type: "cites"
    target_id: "claim-heuristic-visibility-of-status"
  - link_type: "cites"
    target_id: "claim-heuristic-consistency-standards"
  - link_type: "cites"
    target_id: "claim-heuristic-error-prevention"
  - link_type: "cites"
    target_id: "claim-heuristic-recognition-over-recall"
  - link_type: "cites"
    target_id: "claim-heuristic-minimalist-design"
  - link_type: "cites"
    target_id: "claim-f-pattern-mobile"
  - link_type: "cites"
    target_id: "claim-hidden-navigation-degrades"
  - link_type: "cites"
    target_id: "claim-combo-navigation-performs-better"
  - link_type: "cites"
    target_id: "claim-form-single-column"
  - link_type: "cites"
    target_id: "claim-labels-above-fields-mobile"
  - link_type: "cites"
    target_id: "claim-form-controls-need-labels"
  - link_type: "cites"
    target_id: "claim-color-not-only-means"
  - link_type: "cites"
    target_id: "claim-placeholder-not-label"
  - link_type: "cites"
    target_id: "claim-carousel-low-discoverability"
  - link_type: "cites"
    target_id: "claim-scroll-hijack-swipe"
  - link_type: "about"
    target_id: "std-nielsen-heuristics"
---

## Purpose

Tài liệu này tóm lược **các nguyên tắc usability nền tảng** (10 heuristics của Jakob Nielsen) và **bằng chứng của Nielsen Norman Group về hành vi trên mobile**: cách người dùng đọc lướt, điều hướng ẩn hay hiện, form, carousel và scrolljacking. Đây là bộ tiêu chí để chạy heuristic evaluation cho website case study.

## When to Use / When NOT

- **Dùng khi**: thiết kế cấu trúc thông tin, điều hướng, form; khi chạy heuristic evaluation trước usability test.
- **KHÔNG dùng khi**: cần ngưỡng đo được (contrast, kích thước), xem `accessibility-wcag-22-essentials` và `touch-typography-and-layout`.

## Core Knowledge Content

### 1. 10 usability heuristics

10 heuristics của Jakob Nielsen là các nguyên tắc rộng (rule of thumb) cho thiết kế tương tác, không phải guideline cụ thể; chúng được tinh chỉnh năm 1994 và vẫn giữ nguyên tới nay.
<!-- ease:claim id=claim-nielsen-10-heuristics -->

#### Năm heuristic cần soi kỹ khi review website case study

- **#1 Visibility of system status**: luôn cho người dùng biết điều gì đang xảy ra qua phản hồi kịp thời (ví dụ thanh tiến độ đọc, trạng thái đang tải biểu đồ).
<!-- ease:claim id=claim-heuristic-visibility-of-status -->
- **#4 Consistency and standards**: theo quy ước nền tảng và ngành; không để người dùng đoán các từ hay hành động khác nhau có cùng nghĩa không.
<!-- ease:claim id=claim-heuristic-consistency-standards -->
- **#5 Error prevention**: thiết kế tốt nhất ngăn lỗi xảy ra ngay từ đầu.
<!-- ease:claim id=claim-heuristic-error-prevention -->
- **#6 Recognition rather than recall**: để phần tử, hành động và lựa chọn luôn hiển thị, giảm tải trí nhớ (ví dụ chú giải biểu đồ luôn thấy, không phải nhớ màu).
<!-- ease:claim id=claim-heuristic-recognition-over-recall -->
- **#8 Aesthetic and minimalist design**: không chứa thông tin không liên quan hoặc hiếm khi cần.
<!-- ease:claim id=claim-heuristic-minimalist-design -->

### 2. Đọc lướt

Eyetracking của NN/g cho thấy mẫu quét chữ F vẫn tồn tại trên cả desktop lẫn mobile: người đọc tập trung vào đầu trang và mép trái. Vì vậy đặt thông tin quan trọng ở đầu đoạn, dùng tiêu đề và từ khóa đầu dòng.
<!-- ease:claim id=claim-f-pattern-mobile -->

### 3. Điều hướng trên mobile

Ẩn global navigation (chỉ hamburger) làm giảm trải nghiệm trên cả desktop và mobile.
<!-- ease:claim id=claim-hidden-navigation-degrades -->

Các site cho thời gian tìm tới navigation ngắn nhất dùng điều hướng kết hợp: một phần hiển thị sẵn, phần còn lại ẩn.
<!-- ease:claim id=claim-combo-navigation-performs-better -->

### 4. Form

Form trình bày một cột, mỗi trường một hàng.
<!-- ease:claim id=claim-form-single-column -->

Label đặt ngay trên trường nhập cho form mobile và form desktop ngắn.
<!-- ease:claim id=claim-labels-above-fields-mobile -->

Mọi control phải có label thực (`<label>`), và lỗi được báo bằng nhiều tín hiệu chứ không chỉ màu.
<!-- ease:claim id=claim-form-controls-need-labels -->
<!-- ease:claim id=claim-color-not-only-means -->

## Failure Modes (Mandatory)

1. **Placeholder thay label**: người dùng khó nhớ ô cần nhập gì và khó sửa lỗi.
<!-- ease:claim id=claim-placeholder-not-label -->
2. **Carousel cho nội dung quan trọng**: carousel trên màn cảm ứng có độ khám phá thấp và buộc truy cập tuần tự.
<!-- ease:claim id=claim-carousel-low-discoverability -->
3. **Scrolljacking / swipe thay scroll**: ghi đè hành vi cuộn mặc định, chiếm quyền điều khiển và gây mất phương hướng.
<!-- ease:claim id=claim-scroll-hijack-swipe -->
4. **Chỉ có hamburger nhỏ, nhạt, sát logo**: người dùng bỏ qua điều hướng hoàn toàn.
