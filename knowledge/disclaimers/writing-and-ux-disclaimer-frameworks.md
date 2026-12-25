---
id: "writing-and-ux-disclaimer-frameworks"
title: "Các Framework Soạn thảo & Thiết kế UX cho Disclaimer (Plain Language, Layered UX, Anti-Banner-Blindness)"
object_type: "guide"
domain: "legal-communications"
description: "Khung thực hành viết và trình bày disclaimer dễ hiểu, vượt qua hành vi đọc lướt 20-28% và mù banner (banner blindness) dựa trên IPLF, Digital.gov, GDPR, W3C COGA và NN/g."
when:
  - "Khi viết câu chữ microcopy và chọn vị trí đặt disclaimer trên giao diện web, mobile, báo cáo hoặc email."
  - "Khi muốn cân bằng giữa yêu cầu nổi bật pháp lý (conspicuous) và khả năng đọc thực tế (readability)."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/disclaimers-261218/sources/plainlanguagenetwork-what-is.txt"
    sha256: "314c50723d0e60972e9e2621a11c92489e691e2ec98167687c6c714b1ecee799"
  - uri: "_evidence/disclaimers-261218/sources/digitalgov-plain-language.txt"
    sha256: "08db4762ffeb20daf32f479f89e7c7ecc33a158a1fea978347ae2b4b68e18e5e"
  - uri: "_evidence/disclaimers-261218/sources/gdpr-info-art-12.txt"
    sha256: "91713c53eebeef3a28dcddea8ebf8164811bd5368733033d8bf6da291e5cf08a"
  - uri: "_evidence/disclaimers-261218/sources/gdpr-info-recital-58.txt"
    sha256: "ac2a48567f3c2cea7b6f649726f9797a58c0e8e0231cf953b1049fbf362419eb"
  - uri: "_evidence/disclaimers-261218/sources/w3c-cognitive-clear-words.txt"
    sha256: "cc4f7a2af42ec6ed61cebff53aed89b16696d7b8556af6283c6383bbf619d28a"
  - uri: "_evidence/disclaimers-261218/sources/uk-gov-content-plain.txt"
    sha256: "789eaea4fad9427c00ff5c6fcfc289551a9e74e0930ca5f03d220b32d93e6ca4"
  - uri: "_evidence/disclaimers-261218/sources/nng-progressive-disclosure.txt"
    sha256: "72985128f8fcfc6e7b7bd046e3463f7421a553da69b1ea4300e761a3412a48de"
  - uri: "_evidence/disclaimers-261218/sources/nng-how-little-users-read.txt"
    sha256: "85fc112672784a2055488c9fc0bf61c4a5897de3daf206fe6f4b619a51a6d851"
  - uri: "_evidence/disclaimers-261218/sources/nng-banner-blindness.txt"
    sha256: "9436b69b72cf73e71d46007e9bfed79f6386ca926a86a77975d7b62d892a2be7"
link_types:
  - link_type: "cites"
    target_id: "claim-users-read-only-20-to-28-percent-benchmark"
  - link_type: "cites"
    target_id: "claim-plain-language-layered-disclosure"
  - link_type: "cites"
    target_id: "claim-w3c-clear-words-anti-jargon"
  - link_type: "cites"
    target_id: "claim-progressive-disclosure-ux-pattern"
  - link_type: "cites"
    target_id: "claim-banner-blindness-failure-mode"
  - link_type: "cites"
    target_id: "claim-all-caps-conspicuousness-vs-readability"
  - link_type: "depends-on"
    target_id: "what-is-a-disclaimer"
  - link_type: "depends-on"
    target_id: "regulatory-and-disclosure-frameworks"
  - link_type: "about"
    target_id: "fw-ucc-2-316-conspicuousness"
  - link_type: "about"
    target_id: "fw-plain-language-gdpr-transparency"
  - link_type: "about"
    target_id: "fw-progressive-layered-disclosure"
  - link_type: "about"
    target_id: "dt-no-professional-advice"
---

## Purpose

Tài liệu này tổng hợp **các framework thực hành viết câu chữ và thiết kế trải nghiệm người dùng (UX)** cho disclaimer, giải quyết bài toán cốt lõi: làm sao để người đọc **thực sự nhìn thấy, hiểu đúng và không bỏ qua** disclaimer trong bối cảnh người dùng web đọc rất ít và có xu hướng "mù banner".

## When to Use / When NOT

- **Dùng tài liệu này khi**: bắt tay viết microcopy disclaimer cho giao diện web/mobile, bài viết dài, báo cáo tài chính/F&B hoặc sản phẩm AI; cần tổ chức cấu trúc nội dung phân tầng và kiểm thử mức độ dễ hiểu.
- **KHÔNG dùng tài liệu này khi**: cần kiểm tra điều khoản bắt buộc của từng đạo luật (FTC, UCC, SEC, Luật BVQLNTD 2023 — xem `regulatory-and-disclosure-frameworks`).

## Core Knowledge Content

### 1. Thực tế hành vi đọc buộc phải thiết kế theo UX

Nghiên cứu thực nghiệm về hành vi đọc trên web (Weinreich et al., ACM TWEB 2008, được Nielsen Norman Group phân tích) cho thấy trên một trang web trung bình, người dùng chỉ có đủ thời gian đọc **tối đa 28% lượng từ** trong một lượt truy cập, và mức thực tế phổ biến hơn chỉ khoảng **20%**. Nếu disclaimer bị viết thành một khối văn bản đặc chữ hàng trăm từ ở cuối trang, gần như chắc chắn người dùng sẽ lướt qua.
<!-- ease:claim id=claim-users-read-only-20-to-28-percent-benchmark -->

### 2. Framework 1: Plain Language 5 bước (IPLF) & Chu trình 4 trụ cột (Plain Writing Act / tham khảo UX từ GDPR Art. 12)

> **Lưu ý phạm vi pháp lý:** **EU GDPR Điều 12(1)** chỉ điều chỉnh **thông báo minh bạch khi xử lý dữ liệu cá nhân** theo luật châu Âu, **không phải** quy định về disclaimer tài chính hay đầu tư. Tài liệu này chỉ mượn tiêu chuẩn trình bày dễ đọc (*súc tích, minh bạch, dễ hiểu, dễ tiếp cận bằng ngôn ngữ giản dị*) như **khung tham khảo UX**.

Vận dụng quy trình 5 yếu tố của **Liên đoàn Ngôn ngữ Giản dị Quốc tế (IPLF)** — **Audience & Purpose** (đối tượng & mục đích), **Structure** (đưa cảnh báo cốt lõi lên trước theo trình tự logic), **Design** (tách khối, tiêu đề phụ, tương phản), **Expression** (câu ngắn, chủ động) và **Evaluation** (kiểm thử hiểu biết với người đọc thật) — kết hợp chu trình 4 bước *Principles -> Writing -> Design -> Testing* của Đạo luật Plain Writing Act 2010 (Digital.gov) để đảm bảo người đọc *tìm thấy, hiểu đúng và áp dụng được* ngay lần đầu tiên.
<!-- ease:claim id=claim-plain-language-layered-disclosure -->

Về tiêu chuẩn từ vựng chống "legalese" (**W3C COGA Pattern 4.4.1 & GDPR Recital 58**), tác giả nên ưu tiên từ ngữ phổ thông trong nhóm ~1.500 từ quen thuộc nhất, loại bỏ cụm từ mơ hồ (như *"và các trường hợp tương tự khác"*), loại bỏ hoặc giải thích ngay trong vòng 1 cú nhấp chuột mọi thuật ngữ chuyên ngành/viết tắt lạ, và sử dụng hình ảnh trực quan hỗ trợ khi bối cảnh kỹ thuật phức tạp.
<!-- ease:claim id=claim-w3c-clear-words-anti-jargon -->

### 3. Framework 2: Progressive & Layered Disclosure (Công bố phân tầng 3 lớp theo ngữ cảnh)

Thay vì ép người dùng đọc toàn bộ văn bản pháp lý dài ngay lập tức, mô hình **Progressive Disclosure** (Nielsen Norman Group) hiển thị trước những thông tin quan trọng nhất và trì hoãn chi tiết chuyên sâu sang lớp thứ cấp theo yêu cầu, giúp giảm tải nhận thức (*cognitive load*) và giảm sai sót. Áp dụng vào disclaimer gồm 3 lớp: **Lớp 1 (Inline / Just-in-Time Notice — 1–2 câu)** đặt ngay cạnh số liệu ước tính, nút mua hàng hoặc đầu bài viết để nêu đúng 4 yếu tố *(Phạm vi áp dụng -> Ranh giới không thay thế tư vấn chuyên môn -> Cảnh báo rủi ro chính -> Bảo lưu quyền luật định)*; **Lớp 2 (Expandable Callout)** tóm tắt giả định và nguồn dữ liệu; và **Lớp 3 (Full Legal / Methodology Page)** liên kết đầy đủ trang phương pháp luận và điều khoản chi tiết.
<!-- ease:claim id=claim-progressive-disclosure-ux-pattern -->

## Failure Modes (Mandatory)

1. **Mù Banner (Banner Blindness) do thiết kế giống quảng cáo**: Nếu disclaimer được đặt ở vị trí thường dành cho quảng cáo (thanh trên cùng, cột phải), có hiệu ứng nhấp nháy hoặc đứng sát khối khuyến mãi, người dùng sẽ vô thức bỏ qua vì cơ chế chú ý chọn lọc (*banner blindness*). **Cách khắc phục**: Đặt disclaimer ngay trong luồng đọc chính (*inline flow*), dùng kiểu hộp thông báo trung tính đồng bộ hệ thống thiết kế thay vì banner màu mè.
<!-- ease:claim id=claim-banner-blindness-failure-mode -->

2. **Bức tường CHỮ IN HOA toàn bộ (ALL CAPS Wall — Contradiction Resolved)**: Do ảnh hưởng lịch sử từ yêu cầu "conspicuous" của UCC § 1-201(10), nhiều nhóm pháp chế viết toàn bộ đoạn disclaimer dài bằng CHỮ IN HOA. Tuy nhiên, chuẩn nội dung của Chính phủ Anh (**UK GDS Style Guide**) cảnh báo trực diện: *"DO NOT USE BLOCK CAPITALS FOR LARGE AMOUNTS OF TEXT AS IT’S QUITE HARD TO READ"* và yêu cầu dùng kiểu viết hoa đầu câu (*sentence case*). **Cách dung hòa**: UCC § 1-201(10) không hề ép viết toàn bộ thân đoạn bằng chữ in hoa — luật công nhận **tiêu đề chữ in hoa** kết hợp thân đoạn chữ thường (*sentence case*) có cỡ chữ/màu sắc tương phản hoặc đóng khung tách biệt. Đây là giải pháp đạt cả hai mục tiêu: nổi bật trước tòa và dễ đọc với con người.
<!-- ease:claim id=claim-all-caps-conspicuousness-vs-readability -->

3. **Copy-paste nguyên văn disclaimer của đối thủ không kiểm thử**: Nội dung không khớp rủi ro thực tế của sản phẩm sẽ vừa vô nghĩa về mặt pháp lý, vừa phá vỡ lòng tin của người đọc.
