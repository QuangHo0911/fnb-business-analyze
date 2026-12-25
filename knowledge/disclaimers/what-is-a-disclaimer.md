---
id: "what-is-a-disclaimer"
title: "Disclaimer là gì? Bản chất pháp lý, phân loại và tiêu chuẩn hiển nhiên (Conspicuousness)"
object_type: "concept"
domain: "legal-communications"
description: "Giải thích định nghĩa pháp lý và chức năng của disclaimer, phân loại các nhóm disclaimer cốt lõi và tiêu chuẩn nổi bật (conspicuousness)."
when:
  - "Khi cần hiểu đúng disclaimer là gì, khác gì với lời cảnh báo thông thường và gồm những loại nào."
  - "Khi chuẩn bị thiết kế thông báo miễn trừ trách nhiệm cho website, ứng dụng, báo cáo phân tích hoặc nội dung xuất bản."
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/disclaimers-261218/sources/cornell-wex-disclaimer.txt"
    sha256: "6e40b09e26e2c380a7dd532c4af35922eebf46673572ed724718bc8489cefd27"
  - uri: "_evidence/disclaimers-261218/sources/termsfeed-disclaimer-guide.txt"
    sha256: "184e314b24f9b0f0a0fcbee14de2e529d6eee97961deac219b28a04601c4ee57"
  - uri: "_evidence/disclaimers-261218/sources/termly-disclaimer-guide.txt"
    sha256: "e6b883c6ff50435a90dbbc234e3c1133eca857d5994965df16da79363805fc42"
  - uri: "_evidence/disclaimers-261218/sources/cornell-ucc-2-316.txt"
    sha256: "b0d07e169913d698ba4b426a9d877e6d667dc940c35f4a59a866d77e7a6a96c9"
  - uri: "_evidence/disclaimers-261218/sources/cornell-ucc-1-201.txt"
    sha256: "1fb65343d0aa59da8b11c95da4c1c202687d2e5ebc47cd7a67f402ba715eae3e"
link_types:
  - link_type: "cites"
    target_id: "claim-disclaimer-legal-definition"
  - link_type: "cites"
    target_id: "claim-disclaimer-two-core-purposes"
  - link_type: "cites"
    target_id: "claim-ucc-conspicuous-warranty-disclaimer"
  - link_type: "cites"
    target_id: "claim-ucc-express-warranty-override-failure"
  - link_type: "cites"
    target_id: "claim-exculpatory-gross-negligence-void"
  - link_type: "about"
    target_id: "fw-ucc-2-316-conspicuousness"
  - link_type: "about"
    target_id: "fw-sec-pslra-safe-harbor"
  - link_type: "about"
    target_id: "dt-warranty-as-is"
  - link_type: "about"
    target_id: "dt-endorsement-material-connection"
  - link_type: "about"
    target_id: "dt-forward-looking-financial"
  - link_type: "about"
    target_id: "dt-no-professional-advice"
  - link_type: "about"
    target_id: "dt-exculpatory-liability-notice"
---

## Purpose

Tài liệu này định nghĩa bản chất pháp lý và chức năng thực tiễn của **Disclaimer** (tuyên bố miễn trừ trách nhiệm / thông báo giới hạn phạm vi), phân loại các nhóm disclaimer cốt lõi trong xuất bản nội dung, thương mại và sản phẩm số, đồng thời làm rõ tiêu chuẩn **hiển nhiên (conspicuousness)** quyết định một disclaimer có giá trị pháp lý hay không.

## When to Use / When NOT

- **Dùng tài liệu này khi**: cần giải thích chính xác *disclaimer là gì* cho đội sản phẩm, nội dung, marketing hoặc pháp chế; cần chọn đúng loại disclaimer cho website, ứng dụng, báo cáo phân tích (ví dụ case study tài chính/F&B) hoặc điều khoản bảo hành.
- **KHÔNG dùng tài liệu này khi**: cần quyết định thay thế hợp đồng hai bên có chữ ký hay văn bản từ bỏ quyền (xem `disclaimer-vs-waiver-vs-terms`), hoặc cần checklist viết câu chữ theo khung pháp lý và UX cụ thể (xem `regulatory-and-disclosure-frameworks` và `writing-and-ux-disclaimer-frameworks`).

## Core Knowledge Content

### 1. Định nghĩa pháp lý và chức năng của Disclaimer

Trong khoa học pháp lý, **disclaimer** không phải là một câu "bùa hộ mệnh" để né tránh mọi trách nhiệm, mà là một **tuyên bố đơn phương** nhằm từ chối gánh nhận trách nhiệm đối với một yêu cầu cụ thể, khước từ một quyền tài sản, hoặc tuyên bố ranh giới không chịu trách nhiệm trong một bối cảnh xác định (chẳng hạn tuyên bố chấm dứt trách nhiệm khi giải thể công ty hợp danh).
<!-- ease:claim id=claim-disclaimer-legal-definition -->

Ở góc độ thực hành trên sản phẩm số và xuất bản nội dung, một disclaimer thực hiện **hai chức năng song hành**: (1) **cảnh báo (to warn)** người đọc về các rủi ro, giới hạn độ chính xác hoặc mối quan hệ lợi ích liên quan đến nội dung, và (2) **giới hạn phạm vi trách nhiệm (to limit liability)** khi người dùng tự ý dựa vào thông tin tổng quát để ra quyết định.
<!-- ease:claim id=claim-disclaimer-two-core-purposes -->

### 2. Phân loại 5 nhóm Disclaimer cốt lõi

| Nhóm Disclaimer | Cơ sở hiệu lực (`enforcement_basis`) | Mục tiêu chính | Ví dụ điển hình |
| --- | --- | --- | --- |
| **Informational / No-Professional-Advice** (`dt-no-professional-advice`) | `tort-reliance-defense` | Ngăn hình thành sự tin cậy hợp lý (reasonable reliance) như tư vấn y tế, pháp lý, đầu tư chuyên nghiệp | "Nội dung chỉ nhằm mục đích tham khảo, không cấu thành tư vấn tài chính hay pháp lý" |
| **Warranty & "As-Is"** (`dt-warranty-as-is`) | `contract-notice` | Giới hạn hoặc loại trừ bảo hành ngầm định về khả năng thương mại hoặc sự phù hợp cho mục đích cụ thể | "Sản phẩm/phần mềm được cung cấp nguyên trạng (AS IS)..." |
| **Endorsement & Material Connection** (`dt-endorsement-material-connection`) | `statutory-mandate` | Công bố mối quan hệ tài chính, tài trợ, affiliate hoặc sản phẩm tặng miễn phí theo luật chống quảng cáo gây hiểu nhầm | "Bài viết có chứa liên kết tiếp thị liên kết (affiliate)..." |
| **Forward-Looking & Financial/Earnings** (`dt-forward-looking-financial`) | `editorial-reference` *(PSLRA chỉ áp dụng tổ chức phát hành tại Mỹ, loại trừ IPO/nghiên cứu độc lập)* | Cảnh báo rủi ro sai khác cụ thể giữa dự báo/mô hình ước tính và kết quả thực tế | "Các số liệu ước tính mang tính dự phóng và có thể khác biệt đáng kể..." |
| **Exculpatory / Consumer Liability Notice** (`dt-exculpatory-liability-notice`) | `contract-notice` | Thông báo giới hạn trách nhiệm bồi thường trong điều kiện giao dịch hoặc địa điểm vật lý | Biển báo tại bãi giữ xe, điều khoản giới hạn bồi thường trong vé dịch vụ |

<!-- ease:claim id=claim-disclaimer-two-core-purposes -->

### 3. Tiêu chuẩn hiển nhiên (Conspicuousness)

Một disclaimer bằng văn bản — đặc biệt khi loại trừ bảo hành ngầm định theo Bộ luật Thương mại Thống nhất Hoa Kỳ (UCC § 2-316 và § 1-201(10)) — chỉ có hiệu lực nếu đáp ứng tính **hiển nhiên (conspicuous)**: được trình bày sao cho một người bình thường bị ràng buộc *đáng lẽ phải nhận thấy nó* (và tòa án là bên phán quyết tính hiển nhiên này). Để loại trừ bảo hành ngầm định về khả năng thương mại (*implied warranty of merchantability*), văn bản phải nhắc đích danh từ **"merchantability"** và trình bày nổi bật; còn loại trừ bảo hành về sự phù hợp cho mục đích cụ thể (*fitness for a particular purpose*) bắt buộc phải bằng văn bản và hiển nhiên.
<!-- ease:claim id=claim-ucc-conspicuous-warranty-disclaimer -->

## Failure Modes (Mandatory)

1. **Tự mâu thuẫn với cam kết bảo hành rõ ràng (Express Warranty Override)**: Nếu nội dung bán hàng hoặc hợp đồng đưa ra cam kết rõ ràng về tính năng/chất lượng (*express warranty*), sau đó đặt một câu disclaimer phủ nhận toàn bộ bảo hành mà không thể dung hòa hợp lý với nhau, theo UCC § 2-316(1) phần phủ nhận/giới hạn bảo hành đó **trở nên vô hiệu (inoperative)**.
<!-- ease:claim id=claim-ucc-express-warranty-override-failure -->

2. **Lạm dụng điều khoản miễn trừ quá rộng hoặc miễn lỗi cố ý/cẩu thả nghiêm trọng**: Các điều khoản miễn trừ trách nhiệm (*exculpatory clauses*) quá rộng, trái trật tự công cộng, không được công bố rõ ràng cho bên đồng ý, hoặc tìm cách miễn trừ trách nhiệm cho lỗi cẩu thả nghiêm trọng (*gross negligence*) và hành vi cố ý sai phạm sẽ bị tòa án từ chối thi hành.
<!-- ease:claim id=claim-exculpatory-gross-negligence-void -->
