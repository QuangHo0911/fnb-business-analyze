---
id: "fnb-annual-financial-statements"
title: "Cấu Trúc Bộ 3 Báo Cáo Tài Chính Theo Năm Ngành F&B (Chuẩn Quốc Tế & VAS Thông Tư 99/2025)"
object_type: "guide"
domain: "fnb-business-finance"
description: "Cấu trúc bộ 3 báo cáo tài chính năm (P&L, Báo cáo tình hình tài chính, Lưu chuyển tiền tệ), cơ chế liên kết 3 chiều và cập nhật Thông tư 99/2025/TT-BTC tại Việt Nam."
when:
  - "lập hoặc đọc bộ báo cáo tài chính cuối năm chuẩn mực cho doanh nghiệp F&B"
  - "đối chiếu chuẩn quản trị F&B quốc tế (USAR/IFRS) với chế độ kế toán Việt Nam (Thông tư 99/2025 thay Thông tư 200)"
trust_tier: "draft"
version: "1.0.0"
source_attribution:
  - uri: "_evidence/fnb-finance-261217/sources/paperchase-financial-statements.txt"
    sha256: "9b49ed376a77720a2f4a0b28ff6844d2ed913bfe8f8bb38983147279d441708a"
  - uri: "_evidence/fnb-finance-261217/sources/pivotal180-three-statements.txt"
    sha256: "26c7de8dcc0bfc5078a77b2cc8e2cb9789ee5e1aef3b4eeb2a4b5133b2107357"
  - uri: "_evidence/fnb-finance-261217/sources/hbs-read-financial-statements.txt"
    sha256: "c4e65bedf8bef5c94e20d95572c9cad92ad4348fb45966dec4bdaa0ec6b0a5da"
  - uri: "_evidence/fnb-finance-261217/sources/forvis-circular-99.txt"
    sha256: "662268a9abc2160f64980f1cd67b7a340915bf0932df8f53032eeda6a1e0b9b9"
  - uri: "_evidence/fnb-finance-261217/sources/vnbrief-circular-99.txt"
    sha256: "ace91b2349a12202d3ab60bd18f7fe1fa34415b570640fdd9fa57b259e9ddb89"
  - uri: "_evidence/fnb-finance-261217/sources/acclime-circular-99.txt"
    sha256: "defff61e7ee5d547fe53142cc5a4bb72b8a64f264f9f9ff3cc7c2a8e92242258"
  - uri: "_evidence/fnb-finance-261217/sources/expertis-circular-99.txt"
    sha256: "e10a9ec3a64b172c146429928874f492e2a9c6401e82b85f8e0df63f491b4779"
link_types:
  - link_type: "cites"
    target_id: "annual-report-scope-three-statements"
  - link_type: "cites"
    target_id: "three-financial-statements-link"
  - link_type: "cites"
    target_id: "vn-vas-tt99-coa-autonomy"
  - link_type: "cites"
    target_id: "vn-vas-tt99-statement-rename"
  - link_type: "about"
    target_id: "vas-circular-99-2025"
  - link_type: "about"
    target_id: "income-statement-pnl"
  - link_type: "about"
    target_id: "balance-sheet-sofp"
  - link_type: "about"
    target_id: "cash-flow-statement"
  - link_type: "depends-on"
    target_id: "fnb-financial-line-items-glossary"
---

## Purpose

Tài liệu này giải thích cấu trúc đầy đủ của **Bộ 3 Báo cáo Tài chính theo năm (Annual Financial Statements)** trong ngành F&B, cơ chế liên kết toán học chặt chẽ giữa 3 báo cáo (3-Statement Linkages), và điểm cập nhật pháp lý trọng yếu tại Việt Nam khi **Thông tư 99/2025/TT-BTC** chính thức thay thế **Thông tư 200/2014/TT-BTC** từ ngày 01/01/2026.

## When to Use / When NOT

- **Dùng khi:**
  - Hiểu bức tranh tổng thể cuối năm tài chính (lợi nhuận tích lũy, tài sản – nợ vay – vốn chủ sở hữu, và dòng tiền thực tế cả năm) của doanh nghiệp F&B.
  - Thiết lập hoặc chuyển đổi chế độ kế toán doanh nghiệp F&B tại Việt Nam sang Thông tư 99/2025/TT-BTC để tiệm cận IFRS và chuẩn quản trị USAR.
- **Không dùng khi:**
  - Cần bảng tra cứu định nghĩa từng chỉ tiêu chi tiết (xem `fnb-financial-line-items-glossary`).
  - Cần tối ưu vận hành theo tuần/tháng (xem `fnb-monthly-pnl-structure`).

## Core Knowledge Content

### 1. Bộ 3 Báo cáo Tài chính cốt lõi trong Báo cáo năm

Một bộ báo cáo tài chính năm đầy đủ cho doanh nghiệp F&B (chuẩn quốc tế GAAP/IFRS và chuẩn Việt Nam) luôn tích hợp 3 báo cáo chính đi kèm thuyết minh chính sách kế toán (Notes / Accounting Policies) và phân tích của ban điều hành:
<!-- ease:claim id=annual-report-scope-three-statements -->

| Báo cáo năm | Tên tiếng Anh & Mẫu VAS | Bản chất & Câu hỏi trả lời |
| --- | --- | --- |
| **Báo cáo Kết quả Hoạt động Kinh doanh** | Income Statement / P&L (Mẫu B02-DN) | Đo doanh thu, chi phí và lãi/lỗ trong suốt cả năm tài chính (01/01–31/12 hoặc 52–53 tuần) |
| **Báo cáo Tình hình Tài chính** | Statement of Financial Position / Balance Sheet (Mẫu B01-DN) | Ảnh chụp toàn bộ Tài sản, Nợ phải trả và Vốn chủ sở hữu tại đúng ngày khóa sổ cuối năm |
| **Báo cáo Lưu chuyển Tiền tệ** | Cash Flow Statement (Mẫu B03-DN) | Giải thích dòng tiền thực tế vào/ra trong suốt năm theo 3 nhóm: Operating, Investing, Financing |

<!-- ease:claim id=annual-report-scope-three-statements -->

### 2. Cơ chế liên kết 3 chiều giữa 3 Báo cáo (The 3-Statement Linkages)

Ba báo cáo tài chính khóa chặt với nhau bằng các liên kết kế toán bắt buộc: **Lợi nhuận ròng (Net Income)** trên P&L chảy trực tiếp vào **Lợi nhuận giữ lại (Retained Earnings)** thuộc Vốn chủ sở hữu trên Báo cáo Tình hình Tài chính, đồng thời là dòng khởi đầu của Báo cáo Lưu chuyển Tiền tệ (phương pháp gián tiếp) để điều chỉnh khấu hao và biến động vốn lưu động sao cho **Biến động tiền thuần** khớp tuyệt đối với số dư **Tiền cuối kỳ** trên Balance Sheet.
<!-- ease:claim id=three-financial-statements-link -->

### 3. Đối chiếu chuẩn Việt Nam: Thông tư 99/2025/TT-BTC thay thế Thông tư 200/2014/TT-BTC (từ 01/01/2026)

Ngày 27/10/2025, Bộ Tài chính Việt Nam ban hành **Thông tư 99/2025/TT-BTC** thay thế Thông tư 200/2014/TT-BTC, áp dụng cho các năm tài chính bắt đầu từ hoặc sau **01/01/2026**. Một thay đổi mang tính bước ngoặt để tiệm cận chuẩn quốc tế IFRS (IAS 1) là đổi tên **"Bảng cân đối kế toán" (Balance Sheet)** thành **"Báo cáo tình hình tài chính" (Statement of Financial Position — Mẫu B01-DN)** nhằm phản ánh chính xác hơn bản chất tài sản, nợ phải trả và vị thế tài chính của doanh nghiệp.
<!-- ease:claim id=vn-vas-tt99-statement-rename -->

### 4. Quyền tự chủ thiết kế Hệ thống Tài khoản (CoA) & Quản trị nội bộ dưới Thông tư 99/2025

Khác với cơ chế cứng nhắc trước đây của Thông tư 200 (phải xin chấp thuận bằng văn bản của Bộ Tài chính khi thay đổi tài khoản cấp 1–2), **Thông tư 99/2025/TT-BTC** cho phép doanh nghiệp **chủ động sửa đổi, bổ sung tên, mã số, kết cấu và nội dung phản ánh của hệ thống tài khoản, chứng từ và sổ kế toán** sao cho phù hợp với đặc thù vận hành — ví dụ tách chi tiết Food/Beverage COGS, FOH/BOH Labor và Prime Cost theo kiểu USAR — với điều kiện doanh nghiệp phải ban hành **Quy chế quản trị/kiểm soát kế toán nội bộ** rõ ràng và tự chịu trách nhiệm.
<!-- ease:claim id=vn-vas-tt99-coa-autonomy -->

## Failure Modes (Mandatory)

1. **Tách rời 3 báo cáo khi chốt năm (Unreconciled Statements):** Nếu lợi nhuận sau thuế trên P&L không khớp biến động lợi nhuận giữ lại trên Báo cáo Tình hình Tài chính, hoặc dòng tiền thuần trên Cash Flow Statement không khớp số dư tiền mặt/ngân hàng trên Balance Sheet, sổ sách đang bị lỗi hạch toán và không thể dùng để ra quyết định hay vay vốn/gọi vốn.
<!-- ease:claim id=three-financial-statements-link -->

2. **Tùy biến hệ thống tài khoản theo Thông tư 99/2025 mà không ban hành quy chế nội bộ:** Quyền linh hoạt thiết kế tài khoản và chứng từ dưới Thông tư 99 đi kèm nghĩa vụ thiết lập **quy chế quản trị và kiểm soát nội bộ** minh bạch trách nhiệm từng bộ phận; tự ý sửa tài khoản mà thiếu văn bản quy chế nội bộ sẽ tạo rủi ro lớn khi kiểm toán hoặc thanh tra thuế.
<!-- ease:claim id=vn-vas-tt99-coa-autonomy -->
