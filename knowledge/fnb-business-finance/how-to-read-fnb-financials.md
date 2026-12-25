---
id: "how-to-read-fnb-financials"
title: "Hướng Dẫn Cách Đọc Và Chẩn Đoán Sức Khỏe Báo Cáo Tài Chính F&B"
object_type: "guide"
domain: "fnb-business-finance"
description: "Quy trình đọc chéo bộ 3 báo cáo tài chính, nhận diện bẫy lãi trên giấy - hết tiền mặt và dùng các ngưỡng chuẩn thanh khoản/dòng tiền để chẩn đoán sức khỏe quán."
when:
  - "đọc báo cáo tài chính hàng tháng hoặc hàng năm để kiểm tra quán đang khỏe hay gặp rủi ro ẩn"
  - "giải thích vì sao P&L báo lãi nhưng số dư tài khoản ngân hàng lại giảm"
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-financial-statements.txt"
    sha256: "9b49ed376a77720a2f4a0b28ff6844d2ed913bfe8f8bb38983147279d441708a"
  - uri: "_evidence/fnb-finance-261217/sources/vastcfo-working-capital.txt"
    sha256: "fc3a2ea2ea84fdc1ea3cd4c35bbe3a7059fcf201d1285a59cf3fcf8aa7ddfaeb"
  - uri: "_evidence/fnb-finance-261217/sources/pivotal180-three-statements.txt"
    sha256: "26c7de8dcc0bfc5078a77b2cc8e2cb9789ee5e1aef3b4eeb2a4b5133b2107357"
  - uri: "_evidence/fnb-finance-261217/sources/hbs-read-financial-statements.txt"
    sha256: "c4e65bedf8bef5c94e20d95572c9cad92ad4348fb45966dec4bdaa0ec6b0a5da"
  - uri: "_evidence/fnb-finance-261217/sources/aaronallen-cash-flow.txt"
    sha256: "6f524077dc72b48a013d9fdf4bbb09312a3284d56037335da53c41200ee148ae"
link_types:
  - link_type: "cites"
    target_id: "accrual-vs-cash-timing-gap"
  - link_type: "cites"
    target_id: "ocf-exceeds-net-income-diagnostic"
  - link_type: "cites"
    target_id: "pnl-only-blindspot-failure"
  - link_type: "cites"
    target_id: "profit-vs-cash-flow-trap"
  - link_type: "cites"
    target_id: "working-capital-liquidity-benchmarks"
  - link_type: "about"
    target_id: "prime-cost-model"
  - link_type: "about"
    target_id: "income-statement-pnl"
  - link_type: "about"
    target_id: "balance-sheet-sofp"
  - link_type: "about"
    target_id: "cash-flow-statement"
  - link_type: "depends-on"
    target_id: "fnb-financial-line-items-glossary"
  - link_type: "depends-on"
    target_id: "fnb-monthly-pnl-structure"
  - link_type: "depends-on"
    target_id: "fnb-annual-financial-statements"
---

## Purpose

Tài liệu này cung cấp **quy trình đọc và chẩn đoán báo cáo tài chính F&B thực chiến** — giải thích vì sao P&L báo lãi nhưng tài khoản vẫn cạn tiền, cách đọc chéo bộ 3 báo cáo theo thứ tự cố định, và các ngưỡng chuẩn thanh khoản / chất lượng dòng tiền để phát hiện rủi ro sớm.

## When to Use / When NOT

- **Dùng khi:**
  - Cầm bộ báo cáo tài chính hàng tháng hoặc cuối năm của quán cafe, trà sữa, QSR hoặc nhà hàng và muốn biết chính xác cần nhìn dòng nào trước, đối chiếu thế nào.
  - Cần chẩn đoán nguyên nhân quán đông khách, P&L có lãi nhưng luôn căng thẳng tiền mặt trả nhà cung cấp và tiền lương.
- **Không dùng khi:**
  - Chưa nắm định nghĩa cơ bản của COGS, EBITDA, Working Capital, OCF/FCF (hãy đọc `fnb-financial-line-items-glossary` trước).

## Core Knowledge Content

### 1. Nguyên tắc số 1 khi đọc báo cáo F&B: Lợi nhuận kế toán ≠ Tiền mặt thực tế

Báo cáo Kết quả Kinh doanh (P&L) được lập theo **nguyên tắc kế toán dồn tích (accrual accounting)** — ghi nhận doanh thu và chi phí khi phát sinh nghĩa vụ kinh tế, kết hợp các khoản phân bổ trả trước (prepayments) và chi phí không bằng tiền như khấu hao (depreciation) — nên **P&L không bao giờ trùng khớp trực tiếp với Báo cáo Lưu chuyển Tiền tệ**.
<!-- ease:claim id=accrual-vs-cash-timing-gap -->

Trong vận hành F&B, khoảng cách giữa lãi trên P&L và tiền trong ngân hàng phát sinh liên tục từ 5 nguồn: **Khấu hao (non-cash)**, **tăng/giảm tồn kho nguyên vật liệu**, **biến động công nợ phải trả nhà cung cấp (Accounts Payable)**, **tiền trả nợ gốc vay** (không nằm trên P&L nhưng rút tiền mặt) và **tiền mua sắm thiết bị (CapEx)**. Thực tế thống kê từ U.S. Bank cho thấy **82% doanh nghiệp thất bại xuất phát từ khủng hoảng dòng tiền thay vì thiếu lợi nhuận kế toán**.
<!-- ease:claim id=profit-vs-cash-flow-trap -->

### 2. Chẩn đoán sức khỏe thanh khoản qua Vốn lưu động (Working Capital Ratio & Cash Reserve)

| Chỉ tiêu thanh khoản F&B | Ngưỡng khỏe mạnh | Ngưỡng cảnh báo / Nguy hiểm |
| --- | --- | --- |
| **Working Capital Ratio (`Current Assets ÷ Current Liabilities`)** | **1,5 – 2,0** *(nhà hàng truyền thống / bán chậm)* | `1,0 – 1,5`: đệm mỏng; **< 1,0**: *tùy mô hình!* Là **cảnh báo mất khả năng thanh toán kỹ thuật** nếu dòng tiền kinh doanh yếu hoặc tồn kho chậm luân chuyển; **nhưng** với **chuỗi cà phê/QSR thu tiền mặt ngay (Negative Working Capital)** như Starbucks/Highlands/Every Half, **`Operating Current Ratio < 1,0` (ví dụ `0,77×`) có thể là trạng thái chiếm dụng vốn lành mạnh** khi `OCF` dương bền vững và công nợ được trả đúng hạn |
| **Dự phòng thanh khoản (Liquid Operating Reserve)** | **30 – 60 ngày chi phí vận hành** | < 15–30 ngày: rủi ro gián đoạn chuỗi cung ứng hoặc trễ lương khi có sự cố thiết bị/mùa vụ |

<!-- ease:claim id=working-capital-liquidity-benchmarks -->

### 3. Chẩn đoán chất lượng lợi nhuận bằng Dòng tiền Hoạt động (OCF) và Dòng tiền Tự do (FCF)

Trong một doanh nghiệp F&B khỏe mạnh, **Dòng tiền từ hoạt động kinh doanh (Operating Cash Flow) nên thường xuyên lớn hơn Lợi nhuận ròng (Net Income)** để xác nhận lợi nhuận kế toán thực sự chuyển hóa thành tiền mặt, đồng thời kiểm tra **Free Cash Flow (FCF = OCF − CapEx)** — vốn dương ở **78% các chuỗi nhà hàng niêm yết** — nhằm đảm bảo quán tự nuôi được tái đầu tư thay vì sống dựa vào vay nợ liên tục.
<!-- ease:claim id=ocf-exceeds-net-income-diagnostic -->

### 4. Trình tự 4 bước đọc báo cáo tài chính F&B mỗi tháng

| Thứ tự đọc | Báo cáo & Trọng tâm kiểm tra | Rủi ro ngăn chặn |
| --- | --- | --- |
| **Bước 1 — P&L** | Đọc tỷ trọng dọc (`% of Net Sales`) của Food Cost, Beverage Cost, Loaded Labor và Prime Cost; so sánh với ngân sách và cùng kỳ năm trước | Trượt biên lợi nhuận âm thầm do định lượng hoặc lịch ca |
| **Bước 2 — Balance Sheet** | Kiểm tra Working Capital Ratio, tồn kho, tuổi nợ nhà cung cấp, VAT/thuế lương phải nộp và số dư voucher chưa dùng | Phình công nợ ẩn và mất khả năng thanh toán ngắn hạn |
| **Bước 3 — Cash Flow** | Đối chiếu `Net Income → OCF → FCF` để tách dòng tiền kinh doanh khỏi tiền vay nợ hay bán tài sản | Bẫy "có lãi trên sổ nhưng cạn tiền mặt" |
| **Bước 4 — Khóa chéo 3 báo cáo** | Kiểm tra khớp `Net Income → Retained Earnings`, khớp `Net Cash Change → Ending Cash` và rà soát CapEx vs. sửa chữa | Sai sót hạch toán chéo làm méo đồng thời cả 3 báo cáo |

<!-- ease:claim id=pnl-only-blindspot-failure -->

## Failure Modes (Mandatory)

1. **Điểm mù "chỉ đọc P&L" (Managing One Third of the Picture):** Chủ quán F&B rất hay thuộc lòng báo cáo P&L nhưng hầu như không đọc Bảng cân đối kế toán và Báo cáo lưu chuyển tiền tệ. Chỉ đọc P&L đồng nghĩa chỉ quản trị **1/3 bức tranh tài chính** — hoàn toàn mù trước việc công nợ nhà cung cấp phình to, thuế GTGT/thuế lương tích tụ chưa nộp, số dư thẻ quà tặng/đặt cọc tăng cao hoặc vốn lưu động đã tụt xuống dưới ngưỡng 1,0.
<!-- ease:claim id=pnl-only-blindspot-failure -->

2. **Nhầm dòng tiền dương tạm thời là quán đang có lãi bền vững:** Quán có thể có dòng tiền dương trong tháng nhờ chậm trả tiền nhà cung cấp (tăng Accounts Payable) hoặc bán nhiều voucher trả trước (tăng Deferred Revenue), trong khi biên lợi nhuận thực sự âm; chỉ khi đối chiếu đồng thời cả 3 báo cáo mới tránh được ảo giác này.
<!-- ease:claim id=ocf-exceeds-net-income-diagnostic -->
