---
id: "fnb-monthly-pnl-structure"
title: "Cấu Trúc Báo Cáo Kết Quả Kinh Doanh (P&L) Theo Tháng Ngành F&B"
object_type: "guide"
domain: "fnb-business-finance"
description: "Hướng dẫn cấu trúc từng tầng của báo cáo P&L theo tháng chuẩn USAR, cách tách doanh thu/COGS/nhân sự và nhịp theo dõi tuần-tháng."
when:
  - "xây dựng mẫu báo cáo P&L quản trị hàng tháng cho quán cafe, QSR hoặc nhà hàng"
  - "thiết lập hệ thống tài khoản kế toán (Chart of Accounts) để đọc thẳng Prime Cost và biên gộp"
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-financial-statements.txt"
    sha256: "9b49ed376a77720a2f4a0b28ff6844d2ed913bfe8f8bb38983147279d441708a"
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-chart-of-accounts.txt"
    sha256: "b7c0d4abc317ee8373b71de0590f2f9e70382b62d7c7853eb36e6713ce22e1a9"
  - uri: "_evidence/fnb-finance-261217/sources/hbs-read-financial-statements.txt"
    sha256: "c4e65bedf8bef5c94e20d95572c9cad92ad4348fb45966dec4bdaa0ec6b0a5da"
  - uri: "_evidence/fnb-finance-261217/sources/ahlbeck-prime-cost.txt"
    sha256: "1a975ddb2cecb72ddf81b7346627d3d8e7d072c965e1fc7fc453383475612d07"
  - uri: "_evidence/fnb-finance-261217/sources/useforcs-prime-cost.txt"
    sha256: "1096a06ee2c30e668757ed940613a61dc696f7b62f482403b7b48c8cd6db2d77"
link_types:
  - link_type: "cites"
    target_id: "category-matched-sales-cogs-split"
  - link_type: "cites"
    target_id: "contra-revenue-comps-discounts"
  - link_type: "cites"
    target_id: "loaded-labor-cost-components"
  - link_type: "cites"
    target_id: "monthly-pnl-top-to-bottom-flow"
  - link_type: "cites"
    target_id: "omitting-payroll-taxes-failure"
  - link_type: "cites"
    target_id: "weekly-prime-cost-tracking"
  - link_type: "about"
    target_id: "usar"
  - link_type: "about"
    target_id: "prime-cost-model"
  - link_type: "about"
    target_id: "income-statement-pnl"
  - link_type: "depends-on"
    target_id: "fnb-business-model-frameworks"
---

## Purpose

Tài liệu này hướng dẫn cấu trúc chuẩn của **Báo cáo Kết quả Kinh doanh theo tháng (Monthly Restaurant P&L / Income Statement)** trong ngành F&B theo chuẩn USAR — từ cách phân tách doanh thu, giảm trừ doanh thu, giá vốn, nhân sự đầy đủ đến nhịp theo dõi tuần kết hợp chốt sổ tháng.

## When to Use / When NOT

- **Dùng khi:**
  - Thiết lập mẫu báo cáo P&L hàng tháng cho quán cafe, trà sữa, QSR hoặc nhà hàng để điều hành vận hành thực tế.
  - Chuẩn hóa cách hạch toán giảm giá/tặng món (comps/discounts) và phân bổ chi phí nhân sự (lương + BHXH/thuế lương + phụ cấp).
- **Không dùng khi:**
  - Đánh giá nợ vay, công nợ nhà cung cấp, tài sản cố định hoặc dòng tiền cuối kỳ (cần đọc đủ bộ 3 báo cáo trong `fnb-annual-financial-statements` và `how-to-read-fnb-financials`).

## Core Knowledge Content

### 1. Cấu trúc dòng chảy từ trên xuống của P&L tháng ngành F&B (Top-to-Bottom USAR Layout)

Báo cáo P&L theo tháng tổng hợp toàn bộ doanh thu, chi phí và lãi/lỗ phát sinh trong kỳ kế toán, được sắp xếp từ trên xuống theo mức độ kiểm soát được bởi quản lý vận hành nhằm làm nổi bật dòng **Prime Cost** và tỷ trọng **% trên Doanh thu thuần (% of Net Sales)** ở mọi dòng:
<!-- ease:claim id=monthly-pnl-top-to-bottom-flow -->

| Tầng P&L tháng F&B | Khoản mục chính | Ý nghĩa quản trị |
| --- | --- | --- |
| **1. Doanh thu (Sales / Revenue)** | Doanh thu Đồ ăn (Food), Đồ uống (Beverage), Khác − Giảm trừ (Comps/Discounts) = **Net Sales (100%)** | Nền so sánh (mẫu số 100%) cho toàn bộ tỷ trọng chi phí |
| **2. Giá vốn hàng bán (COGS)** | Food COGS, Beverage COGS, Bao bì/vật tư đi kèm món | Tách khớp danh mục với doanh thu để đo biên gộp từng mảng |
| **3. Lợi nhuận gộp (Gross Profit)** | `Net Sales − Total COGS` | Phần dư để trang trải nhân sự, vận hành và mặt bằng |
| **4. Tổng chi phí nhân sự (Total Labor)** | Lương FOH, BOH, Quản lý + Thuế lương, BHXH, phúc lợi | Biến phí/bán biến phí lớn thứ hai của quán |
| **5. Dòng tổng phụ: PRIME COST** | `Total COGS + Total Labor` | Chỉ số sống còn đo hiệu quả vận hành trực tiếp |
| **6. Chi phí vận hành kiểm soát được (Controllable OpEx)** | Vật tư tiêu hao, marketing, điện nước, sửa chữa bảo trì, quản lý chung | Chi phí cửa hàng trưởng tác động được trong ngắn hạn |
| **7. Chi phí mặt bằng (Occupancy Costs)** | Tiền thuê mặt bằng, phí quản lý/CAM, thuế đất, bảo hiểm tài sản | Định phí cam kết theo hợp đồng thuê dài hạn |
| **8. Lợi nhuận hoạt động / EBITDA & Sau khấu hao** | `Operating Profit` − Khấu hao (Depreciation) − Lãi vay (Interest) − Thuế = **Net Income** | Kết quả cuối cùng chảy sang Bảng cân đối & Dòng tiền |

<!-- ease:claim id=monthly-pnl-top-to-bottom-flow -->

### 2. Nguyên tắc tách danh mục Doanh thu — COGS — Nhân sự ngay từ sổ cái

Đồ ăn (Food) và đồ uống (Beverage — đặc biệt cà phê, trà, đồ uống có cồn) có biên lợi nhuận rất khác nhau. Do đó, hệ thống tài khoản phải tách **Doanh thu theo nhóm (Food / Beverage / Other)** và tách **COGS tương ứng đúng theo từng nhóm đó**, đồng thời hiển thị mọi dòng dưới dạng **% trên doanh thu thuần** để nhận diện biến động chi phí độc lập với tăng/giảm sản lượng bán.
<!-- ease:claim id=category-matched-sales-cogs-split -->

### 3. Ghi nhận Giảm giá & Tặng món (Discounts & Comps) bằng tài khoản Giảm trừ doanh thu

Khuyến mãi, chiết khấu và món tặng khách/nhân viên (comps) phải được ghi nhận vào tài khoản **giảm trừ doanh thu (contra-revenue)** nằm giữa Gross Sales và Net Sales, tuyệt đối không giấu vào chi phí marketing. Cách làm này giữ cho **Doanh thu gộp (Gross Sales)**, **Doanh thu thuần (Net Sales)** và **tỷ lệ comps/giảm giá** hoàn toàn minh bạch để kiểm soát thất thoát.
<!-- ease:claim id=contra-revenue-comps-discounts -->

### 4. Thành phần bắt buộc của Tổng chi phí nhân sự đầy đủ (Total Loaded Labor)

Tổng chi phí nhân sự trên P&L tháng không chỉ là lương giờ (gross hourly wages) trả cho nhân viên phục vụ hay pha chế, mà bắt buộc phải cộng đủ: **lương quản lý/bếp trưởng, tăng ca, thuế lương & bảo hiểm bắt buộc (payroll taxes/BHXH), bảo hiểm tai nạn lao động và các khoản phúc lợi/ăn ca nhân viên**.
<!-- ease:claim id=loaded-labor-cost-components -->

### 5. Nhịp chốt sổ tháng kết hợp Flash Report hàng tuần

Mức tối thiểu bắt buộc của mọi cơ sở F&B là chốt đầy đủ báo cáo tài chính **hàng tháng** sau khi khóa sổ hoàn chỉnh. Tuy nhiên, vì tiền thuê mặt bằng và định phí không thay đổi trong tháng, các nhà vận hành hiệu quả đều theo dõi **Doanh thu, COGS ước tính và Nhân sự (Prime Cost) hàng tuần** để có đủ thời gian điều chỉnh lịch ca hoặc kiểm kho trước khi lỗ dồn sang cuối tháng, sau đó đối chiếu (reconcile) lại với P&L tháng chính thức.
<!-- ease:claim id=weekly-prime-cost-tracking -->

### 6. Đối chiếu nhanh: `USAR` ↔ `Starbucks FY2024 Form 10-K` (US GAAP) ↔ `TT 99/2025/TT-BTC`

| Khía cạnh | USAR (cấp cửa hàng) | Starbucks FY2024 Form 10-K (US GAAP) | Thông tư 99/2025/TT-BTC (`B01-DN` VN) |
| :--- | :--- | :--- | :--- |
| **Thuê mặt bằng** | Chi phí `Occupancy` trên P&L | Ghi nhận `ROU Asset` & `Lease Liability` (ASC 842) | **Chưa bắt buộc** ROU/IFRS 16 (hạch toán chi phí thuê hoạt động pre-IFRS 16) |
| **Phân tách DT/COGS** | Tách Food vs Beverage & contra-revenue | Gộp `Company-operated`, `Licensed`, `Other`; trình bày `Product & distribution costs` | Tách Doanh thu bán hàng, giảm trừ doanh thu (`TK 521`), giá vốn (`TK 632`) |
| **Dòng lợi nhuận giữa** | `Prime Cost`, `Store EBITDA`, `Store EBIT` | `Operating Income` (15,0% FY24 GAAP gồm ~`+0,6 pp` thu nhập công ty liên kết; trừ dọc các dòng chi phí ra `14,4%`) | `Lợi nhuận gộp`, `Lợi nhuận thuần từ HĐKD` |

## Failure Modes (Mandatory)

1. **Tính thiếu thuế lương và phúc lợi trong Labor Cost (Understating Loaded Labor):** Nhiều chủ quán chỉ lấy tổng lương gộp (gross wages) chia doanh thu mà bỏ quên bảo hiểm, thuế lương và phúc lợi. Sai sót này làm thấp giả tạo tỷ lệ nhân sự và Prime Cost (ví dụ thực tế tốn $33.000 nhưng sổ chỉ hiện $28.000 lương gộp), khiến quán tưởng đang đạt chuẩn nhưng thực chất bị ăn mòn biên lợi nhuận.
<!-- ease:claim id=omitting-payroll-taxes-failure -->

2. **Gộp chung Doanh thu & COGS đồ ăn/đồ uống hoặc phải gom tay trên Excel:** Khi sổ cái không tách riêng tài khoản Food/Beverage hoặc không khớp bố cục P&L, báo cáo tháng không phản ánh được thất thoát ở quầy bar hay bếp, làm mất giá trị cảnh báo sớm của hệ thống kế toán.
<!-- ease:claim id=category-matched-sales-cogs-split -->
