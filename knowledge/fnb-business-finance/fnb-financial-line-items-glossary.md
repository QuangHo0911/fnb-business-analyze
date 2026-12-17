---
id: "fnb-financial-line-items-glossary"
title: "Từ Điển Định Nghĩa Từng Khoản Mục Trong Báo Cáo Tài Chính Ngành F&B"
object_type: "guide"
domain: "fnb-business-finance"
description: "Định nghĩa chuẩn xác, công thức tính và ý nghĩa vận hành của từng dòng chỉ tiêu trên P&L, Balance Sheet / Statement of Financial Position và Cash Flow Statement."
when:
  - "tra cứu định nghĩa và công thức của từng dòng số liệu trong báo cáo tài chính F&B"
  - "phân biệt đúng COGS, Gross Profit, Prime Cost, EBITDA, Depreciation, Working Capital và Free Cash Flow"
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/fnb-finance-261217/sources/useforcs-prime-cost.txt"
    sha256: "1096a06ee2c30e668757ed940613a61dc696f7b62f482403b7b48c8cd6db2d77"
  - uri: "_evidence/fnb-finance-261217/sources/ahlbeck-prime-cost.txt"
    sha256: "1a975ddb2cecb72ddf81b7346627d3d8e7d072c965e1fc7fc453383475612d07"
  - uri: "_evidence/fnb-finance-261217/sources/hbs-read-financial-statements.txt"
    sha256: "c4e65bedf8bef5c94e20d95572c9cad92ad4348fb45966dec4bdaa0ec6b0a5da"
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-financial-statements.txt"
    sha256: "9b49ed376a77720a2f4a0b28ff6844d2ed913bfe8f8bb38983147279d441708a"
  - uri: "_evidence/fnb-finance-261217/sources/aaronallen-cash-flow.txt"
    sha256: "6f524077dc72b48a013d9fdf4bbb09312a3284d56037335da53c41200ee148ae"
  - uri: "_evidence/fnb-finance-261217/sources/vastcfo-working-capital.txt"
    sha256: "fc3a2ea2ea84fdc1ea3cd4c35bbe3a7059fcf201d1285a59cf3fcf8aa7ddfaeb"
link_types:
  - link_type: "cites"
    target_id: "balance-sheet-equation-elements"
  - link_type: "cites"
    target_id: "capex-miscoded-as-repairs-failure"
  - link_type: "cites"
    target_id: "cash-flow-three-activities"
  - link_type: "cites"
    target_id: "cogs-inventory-formula"
  - link_type: "cites"
    target_id: "pnl-profit-tiers-ebitda"
  - link_type: "cites"
    target_id: "working-capital-and-fcf-formulas"
  - link_type: "about"
    target_id: "usar"
  - link_type: "about"
    target_id: "income-statement-pnl"
  - link_type: "about"
    target_id: "balance-sheet-sofp"
  - link_type: "about"
    target_id: "cash-flow-statement"
---

## Purpose

Tài liệu này là **Từ điển định nghĩa chi tiết từng khoản mục** trên cả 3 báo cáo tài chính ngành F&B (Income Statement / P&L, Balance Sheet / Statement of Financial Position, và Cash Flow Statement), giúp người mới lẫn chủ quán hiểu chính xác bản chất kế toán, công thức tính và ý nghĩa vận hành của từng con số trước khi đọc báo cáo.

## When to Use / When NOT

- **Dùng khi:**
  - Tra cứu ý nghĩa chính xác của bất kỳ dòng chỉ tiêu nào khi cầm trên tay báo cáo tài chính F&B (COGS, Gross Profit, EBITDA, Depreciation, Current Assets/Liabilities, Working Capital, OCF, FCF).
  - Đào tạo quản lý cửa hàng hoặc kế toán nội bộ dùng chung một bộ định nghĩa thống nhất.
- **Không dùng khi:**
  - Cần quy trình đọc chéo báo cáo để chẩn đoán sức khỏe quán (xem `how-to-read-fnb-financials`).

## Core Knowledge Content

### Phần A — Các khoản mục trên Báo cáo Kết quả Kinh doanh (Income Statement / P&L)

#### 1. Cost of Goods Sold (COGS — Giá vốn hàng bán)

**COGS (Giá vốn hàng bán)** là tổng giá trị nguyên vật liệu thực tế đã tiêu thụ để chế biến và phục vụ sản phẩm bán ra trong kỳ (thịt/hải sản, rau củ, sữa, cà phê/trà, đồ uống và bao bì giao kèm món), được tính theo công thức kiểm kê kho chuẩn `COGS = Tồn kho đầu kỳ (Beginning Inventory) + Mua vào trong kỳ (Purchases) − Tồn kho cuối kỳ (Ending Inventory)` chứ không phải số tiền mua hàng tháng đó.
<!-- ease:claim id=cogs-inventory-formula -->

#### 2. Các tầng Lợi nhuận, Khấu hao & EBITDA (Gross Profit, Operating Income, Depreciation, EBITDA, Net Income)

| Khoản mục | Công thức / Định nghĩa | Ý nghĩa đọc hiểu trong F&B |
| --- | --- | --- |
| **Revenue (Doanh thu)** | Tổng tiền thu được từ bán món ăn, đồ uống và dịch vụ (sau trừ comps/giảm giá là Net Sales) | Quy mô dòng tiền vào từ khách hàng |
| **Gross Profit (Lợi nhuận gộp)** | `Doanh thu thuần − COGS` | Phần biên lợi nhuận còn lại sau nguyên liệu để trả lương, vận hành và mặt bằng |
| **Operating Income / EBIT (Lợi nhuận hoạt động)** | `Lợi nhuận gộp − Chi phí hoạt động (Nhân sự, OpEx, Mặt bằng, Khấu hao)` | Khả năng sinh lời cốt lõi từ vận hành quán trước chi phí tài chính và thuế |
| **Depreciation (Khấu hao)** | Mức độ giảm giá trị theo thời gian của tài sản cố định (máy pha cà phê, bếp công nghiệp, cải tạo mặt bằng) | Chi phí kế toán không chi tiền mặt trong kỳ nhưng phản ánh hao mòn đầu tư ban đầu |
| **EBITDA** | `Earnings Before Interest, Taxes, Depreciation, and Amortization` (Lợi nhuận trước lãi vay, thuế và khấu hao) | Thước đo lợi nhuận vận hành lõi dùng để so sánh giữa các quán khác cấu trúc nợ và đầu tư |
| **Net Income (Lợi nhuận ròng / Lãi sau thuế)** | `Lợi nhuận trước thuế (EBT) − Thuế TNDN` | Con số cuối cùng (bottom line) thuộc về chủ sở hữu |

<!-- ease:claim id=pnl-profit-tiers-ebitda -->

### Phần B — Các khoản mục trên Báo cáo Tình hình Tài chính (Balance Sheet / Statement of Financial Position)

Báo cáo Tình hình Tài chính chụp toàn bộ tài sản và nghĩa vụ nợ tại một thời điểm duy nhất theo phương trình kế toán bất biến `Tài sản (Assets) = Nợ phải trả (Liabilities) + Vốn chủ sở hữu (Owners' Equity)`:
<!-- ease:claim id=balance-sheet-equation-elements -->

| Nhóm khoản mục Balance Sheet | Thành phần điển hình trong ngành F&B | Ý nghĩa kiểm soát tài chính |
| --- | --- | --- |
| **Current Assets (Tài sản ngắn hạn)** | Tiền mặt/ngân hàng, tiền quẹt thẻ/ví điện tử đang về, tồn kho thực phẩm/đồ uống, chi phí trả trước (bảo hiểm), phải thu tiệc/doanh nghiệp | Nguồn lực chuyển thành tiền hoặc tiêu dùng trong vòng 12 tháng |
| **Fixed / Non-Current Assets (Tài sản dài hạn)** | Thiết bị bếp, máy pha chế, bàn ghế, chi phí cải tạo mặt bằng (fit-out), phần cứng POS — ghi nhận theo **Nguyên giá trừ Khấu hao lũy kế** | Năng lực tài sản dài hạn phục vụ vận hành nhiều năm |
| **Current Liabilities (Nợ ngắn hạn)** | Phải trả nhà cung cấp (Accounts Payable), lương dồn tích (Accrued Wages), thuế lương/BHXH giữ hộ, VAT/thuế bán hàng thu hộ chưa nộp, tiền tip chưa chi, thẻ quà tặng/voucher khách chưa dùng | Các nghĩa vụ tài chính đến hạn thanh toán trong vòng 12 tháng |
| **Owners' Equity (Vốn chủ sở hữu)** | Vốn góp ban đầu của chủ sở hữu + Lợi nhuận giữ lại (Retained Earnings) | Giá trị tài sản ròng còn lại sau khi lấy tổng tài sản trừ tổng nợ phải trả |

<!-- ease:claim id=balance-sheet-equation-elements -->

### Phần C — Các khoản mục trên Báo cáo Lưu chuyển Tiền tệ (Cash Flow Statement) & Chỉ số Dòng tiền

#### 1. Ba dòng tiền cốt lõi (Operating, Investing, Financing Activities)

| Nhóm dòng tiền | Bản chất dòng tiền trong F&B |
| --- | --- |
| **Operating Activities (OCF — Hoạt động kinh doanh)** | Tiền mặt thu từ bán đồ ăn/uống trừ tiền mặt thực chi cho nguyên liệu, nhân công, mặt bằng và chi phí vận hành thường ngày |
| **Investing Activities (Hoạt động đầu tư)** | Tiền mặt chi mua sắm hoặc thu từ thanh lý tài sản dài hạn (thiết bị bếp, cải tạo mặt bằng, mở chi nhánh mới — CapEx) |
| **Financing Activities (Hoạt động tài chính)** | Tiền mặt vào/ra từ vốn góp chủ sở hữu, vay ngân hàng, trả nợ gốc vay và chia cổ tức/lợi nhuận |

<!-- ease:claim id=cash-flow-three-activities -->

#### 2. Working Capital (Vốn lưu động) & Free Cash Flow (FCF — Dòng tiền tự do)

**Working Capital (Vốn lưu động ròng)** bằng `Tài sản ngắn hạn (Current Assets) − Nợ ngắn hạn (Current Liabilities)` dùng để đo đệm thanh khoản ngắn hạn, còn **Free Cash Flow (FCF — Dòng tiền tự do)** bằng `Operating Cash Flow − Capital Expenditures` (tương đương `Net Income + Depreciation & Amortization − Change in Working Capital − Capital Expenditures`) đo lượng tiền mặt thực sự tự do để trả nợ, chia lãi hoặc mở rộng chi nhánh mới.
<!-- ease:claim id=working-capital-and-fcf-formulas -->

## Failure Modes (Mandatory)

1. **Hạch toán nhầm chi phí mua thiết bị (CapEx) thành chi phí sửa chữa (Repairs OpEx):** Nếu mua một máy làm đá hoặc thiết bị bếp có giá trị lớn và thời gian sử dụng nhiều năm nhưng ghi thẳng vào chi phí sửa chữa trên P&L, sai sót này gây hiệu ứng dây chuyền làm sai cả 3 báo cáo cùng lúc: **làm thấp giả tạo lợi nhuận tháng trên P&L**, **làm thiếu tài sản cố định trên Balance Sheet**, và **xếp nhầm dòng chi đầu tư (Investing) vào dòng chi hoạt động (Operating) trên Cash Flow Statement**.
<!-- ease:claim id=capex-miscoded-as-repairs-failure -->
