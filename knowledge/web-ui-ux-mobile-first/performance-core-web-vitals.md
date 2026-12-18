---
id: "performance-core-web-vitals"
title: "Hiệu năng & Core Web Vitals cho website case study: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1"
object_type: "guide"
domain: "web-ui-ux"
description: "Ngưỡng Core Web Vitals đo ở p75 tách mobile/desktop, và các thực hành chống layout shift, lazy-load đúng, font-display, responsive images để giữ hiệu năng mobile."
when:
  - "Khi đặt performance budget cho website case study có nhiều ảnh minh họa và biểu đồ."
  - "Khi Lighthouse/PageSpeed báo LCP, INP hoặc CLS kém."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/webdev-vitals.txt"
    sha256: "f61e2171e34a3aa9d38f45d3dbf8bd3a4b6b545c9937d7e842f7d72a8cbb1d90"
  - uri: "_evidence/webuiux-261219/sources/webdev-lcp.txt"
    sha256: "f7f037c9b510ea53597cdcd7a3fcaca5e59f2ce6d20234bfe615014e9376fefa"
  - uri: "_evidence/webuiux-261219/sources/webdev-inp.txt"
    sha256: "49521eb280c2e2a3f46cb31a2ccd91bd1af9f26f6325149659f712abce0b2a48"
  - uri: "_evidence/webuiux-261219/sources/webdev-cls.txt"
    sha256: "54c9c1136f2882065c8a96a40eff772f7fccf8d70f11799313eedb53bd95a536"
  - uri: "_evidence/webuiux-261219/sources/webdev-optimize-cls.txt"
    sha256: "b2f2b25e67fab116505abb3bf8385e059fbf74b337ce09d3fe6c8dd8f4fadb21"
  - uri: "_evidence/webuiux-261219/sources/webdev-lazy-loading-images.txt"
    sha256: "bf9dce4030c3661f3129ab72d52914e642e5acd71b1a68b4467265b108d155be"
  - uri: "_evidence/webuiux-261219/sources/webdev-font-best-practices.txt"
    sha256: "41020f9a0fe5ec74fb038e17b87f22ede40b0faeb8bf050e8446065e82e782ad"
  - uri: "_evidence/webuiux-261219/sources/debugbear-lcp.txt"
    sha256: "4acb73c3aed74cb434b3f4fcf5fe104cd9c55385339290ffd080952b0da4fff3"
  - uri: "_evidence/webuiux-261219/sources/debugbear-inp.txt"
    sha256: "da1b110d771ad53ef2ae61cea255a36a729198c1c6e7c350a141df8e7ab1be2d"
  - uri: "_evidence/webuiux-261219/sources/debugbear-cls.txt"
    sha256: "94da42ee2d70cd86d78242290152c998b73e4c1b0c871fd35b299fd4315466d4"
  - uri: "_evidence/webuiux-261219/sources/nng-responsive-design-definition.txt"
    sha256: "c1cf45884e8c43fa4ab7cd3c61f508c07edb06982b32f520c10d3815b58c9316"
  - uri: "_evidence/webuiux-261219/sources/mdn-responsive-images.txt"
    sha256: "4953d9939ae0e90a5ceedbcaabb4d2fceb3980510cc4f667216059b0922b3f37"
link_types:
  - link_type: "cites"
    target_id: "claim-cwv-lcp-2-5s"
  - link_type: "cites"
    target_id: "claim-cwv-inp-200ms"
  - link_type: "cites"
    target_id: "claim-cwv-cls-0-1"
  - link_type: "cites"
    target_id: "claim-cwv-75th-percentile"
  - link_type: "cites"
    target_id: "claim-img-width-height-prevent-cls"
  - link_type: "cites"
    target_id: "claim-font-display-affects-cwv"
  - link_type: "cites"
    target_id: "claim-responsive-images-save-bandwidth"
  - link_type: "cites"
    target_id: "claim-srcset-sizes"
  - link_type: "cites"
    target_id: "claim-no-lazy-load-lcp-image"
  - link_type: "cites"
    target_id: "claim-layout-shift-harms"
  - link_type: "cites"
    target_id: "claim-rwd-ships-same-code"
  - link_type: "about"
    target_id: "std-core-web-vitals"
  - link_type: "depends-on"
    target_id: "mobile-first-responsive-foundations"
---

## Purpose

Tài liệu này đặt **ngân sách hiệu năng cho website case study theo Core Web Vitals** (LCP, INP, CLS) và các thực hành bắt buộc để giữ hiệu năng trên mobile: giữ chỗ cho ảnh, lazy-load đúng chỗ, chiến lược font, responsive images.

## When to Use / When NOT

- **Dùng khi**: đặt performance budget cho trang có nhiều ảnh minh họa và biểu đồ; khi PageSpeed Insights/Lighthouse báo LCP, INP hoặc CLS kém.
- **KHÔNG dùng khi**: cần chuẩn layout (xem `mobile-first-responsive-foundations`) hoặc lỗi accessibility (xem `accessibility-wcag-22-essentials`).

## Core Knowledge Content

### 1. Ba ngưỡng Core Web Vitals

Derived: bảng tóm tắt ba claim ngưỡng được trích dẫn ngay bên dưới (ngưỡng "kém" của LCP > 4 s là quy ước Core Web Vitals, không có claim riêng trong pack).
| Chỉ số | Đo gì | Tốt | Kém |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | tốc độ tải nội dung chính | ≤ 2.5 s | > 4 s |
| INP (Interaction to Next Paint) | độ phản hồi tương tác | ≤ 200 ms | > 500 ms |
| CLS (Cumulative Layout Shift) | độ ổn định bố cục | ≤ 0.1 | > 0.25 |

LCP tốt khi nội dung chính hiển thị trong 2.5 giây kể từ khi trang bắt đầu tải (Google web.dev và DebugBear cùng ngưỡng).
<!-- ease:claim id=claim-cwv-lcp-2-5s -->

INP tốt khi ≤ 200 ms; trên 500 ms là kém.
<!-- ease:claim id=claim-cwv-inp-200ms -->

CLS tốt khi ≤ 0.1; trên 0.25 là kém.
<!-- ease:claim id=claim-cwv-cls-0-1 -->

Đo ở phân vị 75 (p75) của lượt tải trang, tách riêng mobile và desktop; một trang chỉ "đạt" khi cả ba chỉ số đạt ở p75.
<!-- ease:claim id=claim-cwv-75th-percentile -->

### 2. Chống layout shift

Luôn khai báo `width` và `height` (hoặc `aspect-ratio`) cho ảnh và video để trình duyệt giữ chỗ trước khi tải xong; vẫn khai báo kể cả khi CSS đã đặt `max-width: 100%`.
<!-- ease:claim id=claim-img-width-height-prevent-cls -->

Chiến lược `font-display` ảnh hưởng trực tiếp tới LCP, FCP và độ ổn định layout: chọn `swap`/`optional` có chủ đích và preload font quan trọng.
<!-- ease:claim id=claim-font-display-affects-cwv -->

### 3. Ảnh và băng thông

Phục vụ ảnh vừa khe hiển thị bằng `srcset`/`sizes` để người dùng mobile không tải ảnh desktop.
<!-- ease:claim id=claim-responsive-images-save-bandwidth -->
<!-- ease:claim id=claim-srcset-sizes -->

## Failure Modes (Mandatory)

1. **Lazy-load ảnh hero/LCP**: ảnh trong viewport đầu tiên phải eager-load; lazy-load ảnh LCP làm trang chậm hơn.
<!-- ease:claim id=claim-no-lazy-load-lcp-image -->
2. **Layout shift bất ngờ**: chữ nhảy làm người đọc mất chỗ hoặc bấm nhầm link/nút (thường do ảnh không kích thước, font đổi, banner chèn trên cùng).
<!-- ease:claim id=claim-layout-shift-harms -->
3. **Giấu code desktop bằng CSS**: responsive gửi cùng một bộ code cho mọi thiết bị, nên script/ảnh chỉ dành cho desktop vẫn làm nặng trang mobile.
<!-- ease:claim id=claim-rwd-ships-same-code -->
4. **Chỉ đo trên máy dev**: kết quả Lighthouse trên laptop không thay được số liệu thực địa p75 trên mobile.
