---
id: "fnb-business-model-frameworks"
title: "Các Framework Xây Dựng Mô Hình Kinh Doanh F&B Thành Công (USAR, Prime Cost, Menu Engineering, RevPASH)"
object_type: "concept"
domain: "fnb-business-finance"
description: "Tổng hợp các framework quản trị và kinh tế học đơn vị cốt lõi giúp xây dựng và vận hành mô hình F&B có lợi nhuận bền vững."
when:
  - "thiết kế mô hình kinh doanh quán cafe, trà sữa, QSR hoặc nhà hàng mới"
  - "tối ưu biên lợi nhuận thực đơn, năng suất chỗ ngồi và cấu trúc chi phí nguyên vật liệu - nhân sự"
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-chart-of-accounts.txt"
    sha256: "b7c0d4abc317ee8373b71de0590f2f9e70382b62d7c7853eb36e6713ce22e1a9"
  - uri: "_evidence/fnb-finance-261217/sources/useforcs-prime-cost.txt"
    sha256: "1096a06ee2c30e668757ed940613a61dc696f7b62f482403b7b48c8cd6db2d77"
  - uri: "_evidence/fnb-finance-261217/sources/ahlbeck-prime-cost.txt"
    sha256: "1a975ddb2cecb72ddf81b7346627d3d8e7d072c965e1fc7fc453383475612d07"
  - uri: "_evidence/fnb-finance-261217/sources/foost-menu-engineering.txt"
    sha256: "033c8e3e193fc648da658451da8f15ba757272830faa475d8a82f583a38f34a0"
  - uri: "_evidence/fnb-finance-261217/sources/couverte-menu-engineering.txt"
    sha256: "24dd3c58101ac48cbe66e4267abae2ce092cb2c6216ca5c7eb12c66ddfecf794"
  - uri: "_evidence/fnb-finance-261217/sources/sevenrooms-revpash.txt"
    sha256: "223f9f025b59aac572f99a08c99e200d619b4f9c4397bf6e45fa26acbbfa622e"
link_types:
  - link_type: "cites"
    target_id: "menu-engineering-matrix-quadrants"
  - link_type: "cites"
    target_id: "menu-engineering-static-trap"
  - link_type: "cites"
    target_id: "prime-cost-danger-zone-70"
  - link_type: "cites"
    target_id: "prime-cost-formula-benchmark"
  - link_type: "cites"
    target_id: "revpash-formula-capacity"
  - link_type: "cites"
    target_id: "revpash-occupancy-myth"
  - link_type: "cites"
    target_id: "usar-coa-prime-cost-formula"
  - link_type: "cites"
    target_id: "usar-standard-structure"
  - link_type: "about"
    target_id: "usar"
  - link_type: "about"
    target_id: "prime-cost-model"
  - link_type: "about"
    target_id: "menu-engineering-matrix"
  - link_type: "about"
    target_id: "revpash-framework"
---

## Purpose

Tài liệu này tổng hợp 4 framework cốt lõi được chứng minh trong ngành F&B quốc tế (áp dụng cho cả mô hình Cafe/Trà sữa, QSR/Fast-Casual lẫn Nhà hàng Full-Service/Fine Dining) giúp chủ quán và đội ngũ tài chính thiết kế mô hình kinh doanh sinh lời bền vững: **USAR** (chuẩn kế toán nhà hàng), **Prime Cost** (kiểm soát nguyên vật liệu + nhân sự), **Menu Engineering Matrix** (tối ưu thực đơn theo lợi nhuận đóng góp), và **RevPASH** (tối ưu doanh thu trên mỗi chỗ ngồi theo giờ).

## When to Use / When NOT

- **Dùng khi:**
  - Thiết kế mô hình kinh tế đơn vị (unit economics) trước khi mở quán cafe, trà sữa, QSR hoặc nhà hàng mới.
  - Chuẩn hóa hệ thống tài khoản (Chart of Accounts) và cấu trúc KPI để so sánh giữa các chi nhánh hoặc với chuẩn ngành.
  - Tái cấu trúc thực đơn (pricing/recipe costing), ca làm việc (labor scheduling) và năng suất bàn/ghế giờ cao điểm.
- **Không dùng khi:**
  - Chỉ cần mẫu biểu nộp thuế pháp định cuối năm mà không phân tích hiệu quả vận hành (xem `fnb-annual-financial-statements`).
  - Tìm hướng dẫn chi tiết định nghĩa từng dòng chỉ tiêu kế toán (xem `fnb-financial-line-items-glossary`).

## Core Knowledge Content

### 1. USAR — Hệ thống tài khoản chuẩn ngành nhà hàng (Uniform System of Accounts for Restaurants)

Hiệp hội Nhà hàng Quốc gia Hoa Kỳ (National Restaurant Association) ban hành **USAR (Uniform System of Accounts for Restaurants)** làm khung chuẩn mực về kế toán nhà hàng, kiểm soát tài chính, lưu trữ chứng từ và đối chiếu chuẩn ngành.
<!-- ease:claim id=usar-standard-structure -->

Trong hệ thống tài khoản (Chart of Accounts) thiết kế theo tinh thần USAR, các nhóm tài khoản được đánh số nhất quán từ Tài sản (`1000s`) đến Doanh thu (`4000s`), Giá vốn (`5000s`) và Nhân sự (`6000s`) để **Prime Cost = Total COGS (5000s) + Total Labor (6000s)** tính theo % doanh thu hiển thị ngay thành một dòng tổng phụ (subtotal) trực tiếp trên P&L mà không cần gom lại thủ công bằng Excel.
<!-- ease:claim id=usar-coa-prime-cost-formula -->

### 2. Prime Cost Framework — Khung kiểm soát chi phí cốt lõi (COGS + Loaded Labor)

**Prime Cost** là tổng **Giá vốn hàng bán (COGS)** cộng **Tổng chi phí nhân sự đầy đủ (Total Loaded Labor)** chia cho Doanh thu thuần; đây là chỉ số vận hành quan trọng nhất của mô hình F&B vì gộp hai biến phí lớn nhất có quan hệ đánh đổi trực tiếp với nhau theo từng phân khúc mô hình:
<!-- ease:claim id=prime-cost-formula-benchmark -->

| Phân khúc mô hình F&B | Ngưỡng Prime Cost mục tiêu (% Doanh thu thuần) | Đặc điểm đánh đổi COGS vs. Labor |
| --- | --- | --- |
| **QSR / Fast-Casual / Cafe & Trà sữa tối giản** | **55% – 60%** | Nhân sự phục vụ tinh gọn, quy trình chuẩn hóa |
| **Full-Service / Casual Dining** | **60% – 65%** | Cân bằng giữa nguyên liệu chế biến và đội ngũ bếp + phục vụ |
| **Fine Dining** | **Tối đa 68%** | Nguyên liệu cao cấp và tay nghề bếp/phục vụ chuyên sâu |

<!-- ease:claim id=prime-cost-formula-benchmark -->

### 3. Menu Engineering Matrix (Kasavana & Smith) — Ma trận kỹ thuật thực đơn

Phương pháp **Menu Engineering** của Michael Kasavana & Donald Smith chấm điểm từng món trong cùng một nhóm thực đơn theo hai trục là **Contribution Margin (Lợi nhuận đóng góp = Giá bán − Giá vốn định lượng)** và **Popularity / Menu Mix % (tỷ trọng số lượng bán ra so với ngưỡng 70% của thị phần bình quân)** để phân loại món vào 4 nhóm chiến lược:
<!-- ease:claim id=menu-engineering-matrix-quadrants -->

| Nhóm món | Độ phổ biến (Popularity) | Lợi nhuận đóng góp (Contribution Margin) | Hành động quản trị thực đơn |
| --- | --- | --- | --- |
| **Stars** | Cao | Cao | Giữ vững công thức, chất lượng và vị trí nổi bật; tránh giảm giá tràn lan |
| **Plowhorses** | Cao | Thấp | Món khách thích nhưng biên mỏng — tối ưu bằng điều chỉnh nhẹ giá bán, tinh chỉnh định lượng hoặc ghép combo/upsell |
| **Puzzles** | Thấp | Cao | Món lãi tốt nhưng ít người gọi — đổi tên/mô tả hấp dẫn, đặt vào điểm nhìn vàng trên menu hoặc đào tạo nhân viên gợi ý |
| **Dogs** | Thấp | Thấp | Cắt bỏ hoặc thiết kế lại trừ khi đóng vai trò mỏ neo đặc biệt cho trải nghiệm khách |

<!-- ease:claim id=menu-engineering-matrix-quadrants -->

### 4. RevPASH (Revenue Per Available Seat Hour) — Quản trị doanh thu theo công suất & thời gian

Do Giáo sư Sherri Kimes (Cornell University) khởi xướng, **RevPASH** đo lường hiệu quả chuyển hóa không gian chỗ ngồi và khung giờ mở cửa thành doanh thu theo công thức `RevPASH = Tổng doanh thu ÷ (Số chỗ ngồi khả dụng × Số giờ mở cửa)` (tương đương `Seat Occupancy % × Average Spend per Cover ÷ Dining Duration`), giúp chủ quán tối ưu đồng thời tốc độ xoay bàn (Table Turnover) và hóa đơn trung bình (Average Check) theo từng khung giờ cao điểm/thấp điểm.
<!-- ease:claim id=revpash-formula-capacity -->

## Failure Modes (Mandatory)

1. **Vượt ngưỡng Prime Cost 70% (Vùng nguy hiểm cấu trúc):** Khi tổng COGS + Nhân sự vượt quá **70% doanh thu**, hầu như không mô hình nhà hàng/cafe nào có thể duy trì lợi nhuận bền vững sau khi trừ tiền mặt bằng, điện nước, marketing và khấu hao — dù tối ưu các chi phí nhỏ đến đâu.
<!-- ease:claim id=prime-cost-danger-zone-70 -->

2. **Bẫy ma trận Menu Engineering tĩnh (Static Matrix Trap):** Xem kết quả phân loại Stars/Plowhorses/Puzzles/Dogs là cố định cả năm là sai lầm phổ biến; khi giá nguyên liệu đầu vào biến động hoặc đối thủ đổi giá, một món **Star** có thể âm thầm trượt xuống thành **Plowhorse** giữa hai kỳ rà soát nếu không cập nhật giá vốn định lượng định kỳ.
<!-- ease:claim id=menu-engineering-static-trap -->

3. **Ngộ nhận "quán kín bàn là tối ưu doanh thu" (Occupancy Myth):** Chỉ nhìn tỷ lệ lấp đầy chỗ ngồi (Occupancy %) mà bỏ qua thời gian khách ngồi (dwell time) và chi tiêu bình quân sẽ che giấu tình trạng doanh thu/giờ thấp; cố nhồi công suất mà không cân đối bếp và phục vụ còn làm giảm chất lượng món, sai đơn và hỏng trải nghiệm khách hàng.
<!-- ease:claim id=revpash-occupancy-myth -->
