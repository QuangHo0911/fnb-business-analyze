---
id: "disclaimer-vs-waiver-vs-terms"
title: "So sánh Disclaimer, Waiver, Terms of Service và Thông báo Công bố Bắt buộc"
object_type: "comparison"
domain: "legal-communications"
description: "Phân biệt rõ Disclaimer đơn phương với Waiver từ bỏ quyền, Terms of Service và Statutory Disclosure để chọn đúng công cụ pháp lý."
when:
  - "Khi phân vân liệu chỉ cần đặt một dòng disclaimer hay bắt buộc phải có clickwrap Terms of Service hoặc Waiver có chữ ký."
  - "Khi thiết kế kiến trúc tài liệu pháp lý cho sản phẩm số, dịch vụ hoặc nền tảng nội dung."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/disclaimers-261218/sources/cornell-wex-disclaimer.txt"
    sha256: "6e40b09e26e2c380a7dd532c4af35922eebf46673572ed724718bc8489cefd27"
  - uri: "_evidence/disclaimers-261218/sources/cornell-wex-waiver.txt"
    sha256: "8056e9558389ef8664a4c6a4d1aa26c62aeacbd04ea1080f5b925f9db8ec5c05"
  - uri: "_evidence/disclaimers-261218/sources/cornell-wex-exculpatory-clause.txt"
    sha256: "9d1f890f5d150852834b7c4ee9867e80e13670ee21ec67417803bc5e110e2f09"
  - uri: "_evidence/disclaimers-261218/sources/termsfeed-disclaimer-guide.txt"
    sha256: "184e314b24f9b0f0a0fcbee14de2e529d6eee97961deac219b28a04601c4ee57"
  - uri: "_evidence/disclaimers-261218/sources/vn-blds-2015-phan3.txt"
    sha256: "d66668073e1c6e7fe38dd646266e4640e9763a5231e8d3cfd59b97122e88b701"
link_types:
  - link_type: "cites"
    target_id: "claim-disclaimer-legal-definition"
  - link_type: "cites"
    target_id: "claim-waiver-vs-disclaimer-vs-tos-distinction"
  - link_type: "cites"
    target_id: "claim-vn-transparency-disclosure-requirement"
  - link_type: "cites"
    target_id: "claim-exculpatory-gross-negligence-void"
  - link_type: "cites"
    target_id: "claim-uk-consumer-notices-fairness-binding"
  - link_type: "compares"
    target_id: "what-is-a-disclaimer"
  - link_type: "compares"
    target_id: "why-disclaimers-matter-and-limits"
  - link_type: "about"
    target_id: "fw-progressive-layered-disclosure"
  - link_type: "about"
    target_id: "dt-exculpatory-liability-notice"
---

## Purpose

Tài liệu so sánh trực diện 4 công cụ pháp lý thường bị dùng lẫn lộn — **Disclaimer**, **Waiver (Văn bản từ bỏ quyền)**, **Terms of Service (Điều khoản sử dụng)** và **Statutory Disclosure (Công bố bắt buộc theo luật)** — giúp đội sản phẩm, nội dung và pháp chế chọn đúng cơ chế tương ứng với mức độ rủi ro.

## When to Use / When NOT

- **Dùng tài liệu này khi**: cần quyết định xem một tình huống rủi ro chỉ cần đặt thông báo **Disclaimer** đơn phương, hay bắt buộc phải thu nhận sự đồng ý chủ động (**Clickwrap Terms / Signed Waiver**), hay phải thực hiện **Statutory Disclosure** theo mẫu luật định.
- **KHÔNG dùng tài liệu này khi**: đã xác định chắc chắn dùng disclaimer và chỉ cần tìm hiểu định nghĩa hoặc cách viết chi tiết (xem `what-is-a-disclaimer`, `regulatory-and-disclosure-frameworks`, `writing-and-ux-disclaimer-frameworks`).

## Core Knowledge Content

### 1. Bản chất khác biệt cốt lõi

**Disclaimer** mang tính **đơn phương (*unilateral notice*)**: bên công bố tuyên bố ranh giới trách nhiệm, từ chối nhận trách nhiệm cho một yêu cầu cụ thể hoặc cảnh báo rủi ro mà không nhất thiết đòi hỏi bên kia ký kết một hợp đồng riêng biệt.
<!-- ease:claim id=claim-disclaimer-legal-definition -->

Ngược lại, **Waiver** (từ bỏ quyền) là hành vi **cố ý và tự nguyện từ bỏ một quyền hoặc đặc quyền pháp lý đã được công nhận** của chính người đang nắm giữ quyền đó (bằng văn bản hoặc suy luận từ hành vi), còn **Terms of Service (ToS) & Privacy Policy** quy định bộ luật chơi tổng thể và cách xử lý dữ liệu — trong đó việc chôn cảnh báo rủi ro đặc thù sâu bên trong ToS không hiệu quả bằng một disclaimer độc lập, dễ tìm đặt đúng nơi phát sinh rủi ro.
<!-- ease:claim id=claim-waiver-vs-disclaimer-vs-tos-distinction -->

### 2. Bảng ma trận so sánh quyết định

| Tiêu chí | Disclaimer | Waiver / Release | Terms of Service (ToS) | Statutory Disclosure |
| --- | --- | --- | --- | --- |
| **Cơ chế pháp lý** | Thông báo đơn phương (`unilateral notice`) | Hành vi tự nguyện từ bỏ quyền có sẵn (`affirmative relinquishment`) | Hợp đồng theo mẫu / Điều kiện giao dịch chung (`bilateral contract`) | Nghĩa vụ công bố bắt buộc do luật áp đặt (`statutory mandate`) |
| **Cần hành động đồng ý (Consent)?** | Thường không (chỉ cần *conspicuous* & *accessible*) | Có — ưu tiên văn bản ký hoặc xác nhận rõ ràng | Có — cần công khai trước giao dịch (Clickwrap mạnh hơn Browsewrap) | Không cần "đồng ý", nhưng bắt buộc *unavoidable* & đúng chuẩn |
| **Mục tiêu bảo vệ chính** | Ngăn *reasonable reliance*, cảnh báo rủi ro đặc thù, giới hạn bảo hành | Chuyển giao/từ bỏ quyền khởi kiện đối với rủi ro xác định | Quản trị toàn bộ quan hệ sử dụng dịch vụ, tài khoản, thanh toán, tranh chấp | Tránh xử phạt hành chính về quảng cáo gây hiểu nhầm, chứng khoán, dữ liệu |
| **Rủi ro vô hiệu chính** | Mập mờ, bị chôn sâu, mâu thuẫn cam kết chính | Vượt giới hạn chính sách công, miễn lỗi cố ý/cẩu thả nghiêm trọng | Vi phạm danh mục điều khoản cấm (Đ.25 Luật BVQLNTD 2023; UK CRA 2015) | Thiếu trung thực, giấu sau link "Xem thêm", không đổi *net impression* |

<!-- ease:claim id=claim-waiver-vs-disclaimer-vs-tos-distinction -->

### 3. Quy tắc chọn nhanh theo bối cảnh

Với nội dung biên tập, case study phân tích tài chính hoặc dịch vụ số/SaaS tại Việt Nam, hãy tách **Disclaimer độc lập (Lớp 1 inline)** đặt tại điểm nhạy cảm (như bảng ước tính, kết quả AI, liên kết affiliate), đồng thời dùng **Terms of Service** làm nền tảng hợp đồng phải được **công khai rõ ràng, dễ hiểu bằng tiếng Việt trước giao dịch** theo Điều 23 khoản 2 Luật Bảo vệ quyền lợi người tiêu dùng 2023 và Điều 406 khoản 2 Bộ luật Dân sự 2015.
<!-- ease:claim id=claim-vn-transparency-disclosure-requirement -->

Với các hoạt động có rủi ro tổn hại vật lý hoặc tài chính cao có sự tham gia trực tiếp, không nên chỉ dựa vào biển báo Disclaimer đơn phương mà cần **Waiver** có xác nhận rõ ràng — đồng thời lưu ý tòa án vẫn từ chối thi hành điều khoản miễn trừ quá rộng, trái trật tự công cộng hoặc tìm cách miễn trừ lỗi cẩu thả nghiêm trọng và hành vi cố ý.
<!-- ease:claim id=claim-exculpatory-gross-negligence-void -->

## Failure Modes (Mandatory)

1. **Dùng Disclaimer đơn phương thay cho Terms of Service / Clickwrap**: Một dòng chữ nhỏ ở chân trang không đủ tạo thành thỏa thuận hợp đồng ràng buộc về thanh toán, bản quyền nội dung người dùng tạo ra hay cơ chế giải quyết tranh chấp.
2. **Chôn mọi cảnh báo rủi ro đặc thù vào trang Terms of Service dài 20 trang**: Việc gom toàn bộ disclaimer vào ToS khiến người dùng không nhận được cảnh báo đúng lúc, làm suy yếu lập luận về tính minh bạch và công bằng đối với cả điều khoản hợp đồng lẫn thông báo tiêu dùng (như tiêu chuẩn của UK Consumer Rights Act 2015).
<!-- ease:claim id=claim-uk-consumer-notices-fairness-binding -->

3. **Tưởng rằng ký Waiver đồng nghĩa với miễn trách nhiệm tuyệt đối**: Ngay cả khi khách hàng đã ký văn bản từ bỏ quyền, tòa án vẫn bác bỏ nếu điều khoản miễn trừ trái trật tự công cộng, miễn trách nhiệm cho hành vi cố ý/cẩu thả nghiêm trọng hoặc tước bỏ quyền bắt buộc của người tiêu dùng theo luật.
