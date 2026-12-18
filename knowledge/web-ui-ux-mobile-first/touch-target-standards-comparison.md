---
id: "touch-target-standards-comparison"
title: "So sánh chuẩn vùng chạm: WCAG 24px (AA) vs 44px (AAA) vs Apple 44pt vs Material 48dp vs NN/g 1cm"
object_type: "comparison"
domain: "web-ui-ux"
description: "So sánh các ngưỡng vùng chạm của W3C, Apple, Google và NN/g, giải thích vì sao không mâu thuẫn thực chất và chọn ngưỡng áp dụng cho website case study."
when:
  - "Khi cần chốt một con số vùng chạm duy nhất cho design system."
  - "Khi các nguồn chuẩn đưa ra con số khác nhau và cần lý giải."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/webuiux-261219/sources/w3c-wcag22-recommendation.txt"
    sha256: "74f5531e0dc99f814e8cd5efc5892fb33df3bf2f7dea1d67e4e8b91cd00b9207"
  - uri: "_evidence/webuiux-261219/sources/w3c-understanding-target-size-minimum.txt"
    sha256: "99a5b9d0faa4f297a56a39b7e5227afa0c9995c6faca6f4d9ca8b7b2c9d3b89a"
  - uri: "_evidence/webuiux-261219/sources/apple-hig-accessibility.txt"
    sha256: "ab6e0e0e46252cb3d7886e3949dd7cf2dc2037bd0a5a7c2cd1c056ff7fbc1513"
  - uri: "_evidence/webuiux-261219/sources/google-android-touch-target.txt"
    sha256: "6eecb3c30f58cebc0647341b354aed74f54c9f92829a70d236093b45e0c8e3e9"
  - uri: "_evidence/webuiux-261219/sources/webdev-accessible-tap-targets.txt"
    sha256: "d29f63701807ad722f34ee46dccdfddcbff82b94cf81bb06677071c9dc16d978"
  - uri: "_evidence/webuiux-261219/sources/nng-touch-target-size.txt"
    sha256: "7c1282a56ec2096951c11ebcfe3b50f7d5abbaf456cbd23a2fd1527ba7ac3b7e"
  - uri: "_evidence/webuiux-261219/sources/mdn-mobile-accessibility-checklist.txt"
    sha256: "c8b111192eadffe9a159e04314379b958f7596b68ccca7dfca5a5f9590d77637"
link_types:
  - link_type: "cites"
    target_id: "claim-wcag-target-size-minimum-24"
  - link_type: "cites"
    target_id: "claim-wcag-target-size-enhanced-44"
  - link_type: "cites"
    target_id: "claim-apple-control-size-44-28"
  - link_type: "cites"
    target_id: "claim-google-touch-target-48dp"
  - link_type: "cites"
    target_id: "claim-nng-touch-target-1cm"
  - link_type: "cites"
    target_id: "claim-touch-target-minimum-disagreement"
  - link_type: "cites"
    target_id: "claim-fingertip-width"
  - link_type: "cites"
    target_id: "claim-touch-targets-spaced-8px"
  - link_type: "cites"
    target_id: "claim-icon-padding-expands-target"
  - link_type: "cites"
    target_id: "claim-targets-big-then-spaced"
  - link_type: "cites"
    target_id: "claim-touch-targets-large-enough"
  - link_type: "about"
    target_id: "std-wcag-22"
  - link_type: "about"
    target_id: "std-apple-hig"
  - link_type: "about"
    target_id: "std-material-design"
  - link_type: "depends-on"
    target_id: "accessibility-wcag-22-essentials"
  - link_type: "depends-on"
    target_id: "touch-typography-and-layout"
  - link_type: "compares"
    target_id: "accessibility-wcag-22-essentials"
  - link_type: "compares"
    target_id: "touch-typography-and-layout"
---

## Purpose

Tài liệu này **so sánh các ngưỡng vùng chạm** của W3C (WCAG 2.2), Apple (HIG), Google (Material/Android, web.dev) và Nielsen Norman Group, giải thích vì sao chúng khác nhau và **chốt ngưỡng áp dụng cho website case study**.

## When to Use / When NOT

- **Dùng khi**: cần một con số vùng chạm duy nhất cho design system; khi các nguồn đưa ra con số khác nhau và cần lý giải.
- **KHÔNG dùng khi**: cần toàn bộ quy chuẩn chạm và chữ (xem `touch-typography-and-layout`) hay toàn bộ WCAG (xem `accessibility-wcag-22-essentials`).

## Core Knowledge Content

### 1. Bảng so sánh

Derived: bảng tóm tắt các claim được trích dẫn ngay bên dưới.
| Nguồn | Ngưỡng | Bản chất |
| --- | --- | --- |
| WCAG 2.2 SC 2.5.8 (AA) | ≥ 24×24 CSS px, hoặc đủ khoảng cách | Sàn tuân thủ bắt buộc |
| WCAG 2.2 SC 2.5.5 (AAA) | ≥ 44×44 CSS px | Mức nâng cao |
| Apple HIG (iOS/iPadOS) | mặc định 44×44 pt, tối thiểu 28×28 pt | Khuyến nghị nền tảng |
| Google Material / web.dev | ≥ 48×48 dp/px, cách nhau 8 | Khuyến nghị nền tảng |
| NN/g | ≥ 1cm × 1cm vật lý | Khuyến nghị từ nghiên cứu |

WCAG 2.5.8 (AA): vùng chạm tối thiểu 24×24 CSS px, có ngoại lệ về khoảng cách.
<!-- ease:claim id=claim-wcag-target-size-minimum-24 -->

WCAG 2.5.5 (AAA): vùng chạm tối thiểu 44×44 CSS px.
<!-- ease:claim id=claim-wcag-target-size-enhanced-44 -->

Apple HIG: mặc định 44×44 pt, tối thiểu 28×28 pt trên iOS/iPadOS.
<!-- ease:claim id=claim-apple-control-size-44-28 -->

Google: 48×48dp, cách nhau 8dp (khoảng 9mm).
<!-- ease:claim id=claim-google-touch-target-48dp -->

NN/g: tối thiểu 1cm × 1cm vật lý.
<!-- ease:claim id=claim-nng-touch-target-1cm -->

### 2. Mâu thuẫn và cách giải

Các nguồn có vẻ mâu thuẫn về "tối thiểu": Google/Material khuyến nghị tối thiểu 48dp trong khi WCAG 2.5.8 AA chỉ yêu cầu 24 CSS px.
<!-- ease:claim id=claim-touch-target-minimum-disagreement -->

Cách giải (đã ghi vào claim): cả hai cùng đứng vững vì khác bản chất. 24px là **sàn tuân thủ** để không bị đánh trượt AA; 44–48 là **mục tiêu thiết kế** của nền tảng để chạm thoải mái. Cơ sở vật lý: đầu ngón tay rộng 1.6–2cm nên target càng gần 1cm càng ít chạm nhầm.
<!-- ease:claim id=claim-fingertip-width -->

Ngoài kích thước, khoảng cách cũng là một phần của chuẩn: khoảng 8px giữa các target.
<!-- ease:claim id=claim-touch-targets-spaced-8px -->

### 3. Quyết định cho website case study

Decision: mọi target ≥ 24×24 CSS px là bắt buộc (đạt AA); nút, link điều hướng, CTA và toggle trong biểu đồ nhắm ≥ 44×44 CSS px; link trong đoạn văn dùng ngoại lệ inline của 2.5.8 nhưng giữ line-height ≥ 1.5 để không dính nhau. Đây là suy luận từ các claim trong tài liệu, không phải trích dẫn của một nguồn duy nhất.

Icon nhỏ dùng padding để nâng vùng chạm lên 44–48px mà không đổi kích thước hiển thị.
<!-- ease:claim id=claim-icon-padding-expands-target -->

## Failure Modes (Mandatory)

1. **Coi 24px là mục tiêu thiết kế**: đạt AA nhưng vẫn chạm nhầm nhiều trên điện thoại.
2. **Chỉ tăng khoảng cách cho target quá nhỏ**: target phải đủ lớn trước.
<!-- ease:claim id=claim-targets-big-then-spaced -->
3. **Đổi đơn vị sai**: pt (Apple) và dp (Android) xấp xỉ CSS px ở mật độ chuẩn; đo bằng DevTools sau khi render, không đo trên file thiết kế đã scale.
4. **Bỏ qua vùng chạm vì "đã có hover"**: trên mobile vùng chạm phải đủ lớn để thao tác bằng ngón tay.
<!-- ease:claim id=claim-touch-targets-large-enough -->
