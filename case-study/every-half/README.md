# Case Study Tài Chính: Every Half Coffee Roasters

> **Pháp nhân:** Công ty Cổ phần Every Half Bean (`MST: 0316718291`)  
> **Quy mô mô hình hóa:** **47 cửa hàng** (cuối năm 2026: 34 TP.HCM, 8 Hà Nội, 3 Đà Nẵng, 1 Lâm Đồng, 1 Bình Dương) + **2 xưởng rang** + **mảng B2B & CPG**  
> **Chuẩn cấu trúc báo cáo:** P&L hợp nhất theo **Starbucks Corporation (US GAAP Form 10-K FY2024)**; P&L cấp cửa hàng theo **USAR** (đồng bộ với [fnb-monthly-pnl-structure.md](../../knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md)); Bảng Cân đối theo **Thông tư 99/2025/TT-BTC** (*Báo cáo Tình hình Tài chính*)  
> **Cập nhật:** 17/12/2026

---

## 1. Tóm tắt Điều hành (Executive Financial Snapshot — Cuối 2026)

| Chỉ số tài chính (Ước tính hợp nhất) | Giá trị / Tháng | Quy đổi Năm (Run-rate) | % Doanh thu | Mỏ neo kiểm chứng & Tầng bằng chứng |
| :--- | :---: | :---: | :---: | :--- |
| **Tổng Doanh thu thuần (Net Revenues)** | **22,00 tỷ VNĐ** | ~264 tỷ *(~10,4M USD)* | **100,0%** | Bán lẻ 47 quán (`20,0 tỷ`) + B2B/CPG (`2,0 tỷ`) `[T1+T2+T3]` |
| **Lợi nhuận gộp (Gross Profit)** | **14,80 tỷ VNĐ** | ~177,6 tỷ | **67,3%** | COGS bán lẻ `30,5%`, B2B/CPG `55%` (Starbucks: `69,1%`) `[T2]` |
| **Store EBITDA (47 cửa hàng)** | **4,20 tỷ VNĐ** | ~50,4 tỷ | **21,0%** *(DT quán)* | Trước khấu hao & HQ `[T2]` |
| **Store Operating Profit (Store EBIT)** | **3,05 tỷ VNĐ** | ~36,6 tỷ | **15,25%** *(DT quán)* | **Khớp chính xác mỏ neo DSG Consumer Partners (`14%–16%`)** `[T1]` |
| **Chi phí Quản lý chung (G&A / HQ)** | **(2,25) tỷ VNĐ** | ~(27,0) tỷ | **10,2%** | ~45 nhân sự HQ (Starbucks: `7,0%`) `[T1+T2+T3]` |
| **Company EBITDA hợp nhất** | **+2,50 tỷ VNĐ** | ~+30,0 tỷ | **+11,4%** | Đã vượt điểm hòa vốn cấp tập đoàn (từ mốc ~30–35 quán) |
| **Lợi nhuận hoạt động (Company EBIT)** | **+1,15 tỷ VNĐ** | ~+13,8 tỷ | **+5,2%** | Sau Khấu hao toàn hệ thống `1,35 tỷ/tháng` |
| **Lợi nhuận ròng (Net Income)** | **+1,36 tỷ VNĐ** | ~+16,3 tỷ | **+6,2%** | Gồm lãi tiền gửi `+0,55 tỷ`, trừ CIT 20% *(0 nếu còn lỗ lũy kế)* |
| **Dòng tiền tự do (FCF / Net Burn)** | **(1,00) tỷ VNĐ** | ~(12,0) tỷ | — | OCF `+2,40 tỷ` đã tự gánh **~70%** Expansion CapEx `(3,40 tỷ)` |
| **Tiền mặt ước còn (Cuối 2026)** | **~155,0 tỷ VNĐ** | *~6,1 triệu USD* | — | Dư sau 3 vòng gọi vốn (`$11M+` + Seed), Runway >5 năm `[T1+T3]` |

---

## 2. Cấu trúc Bộ Tài liệu trong Thư mục

| File | Nội dung chính | Đối tượng / Mục đích sử dụng |
| :--- | :--- | :--- |
| [01-monthly-financial-statements.md](./01-monthly-financial-statements.md) | Trọn bộ **P&L Hợp nhất** (chuẩn Starbucks), **P&L cấp cửa hàng theo 5 Variants** (chuẩn USAR), **Báo cáo Tình hình Tài chính** (TT 99/2025), **Lưu chuyển Tiền tệ** và **Phân tích Độ nhạy**. | Đọc toàn cảnh sức khỏe tài chính & Unit Economics của Every Half. |
| [02-bottom-up-workings-and-assumptions.md](./02-bottom-up-workings-and-assumptions.md) | Toàn bộ phép tính **Bottom-up 4 Mảnh ghép**: giải mã 5 hóa đơn thật (`iPOS` & `M-Invoice`), định lượng COGS từng món, bảng giá thuê mặt bằng thực địa, Total Loaded Labor, CapEx máy pha/xưởng rang & bộ máy HQ. | Kiểm tra công thức tính ngược, nguồn gốc từng giả định và điều chỉnh tham số. |
| [03-source-register-and-evidence-audit.md](./03-source-register-and-evidence-audit.md) | Phân loại minh bạch **3 tầng bằng chứng** (`Tầng 1: Fact`, `Tầng 2: Proxy`, `Tầng 3: Assumption`), danh mục đầy đủ URL gốc, các điểm đính chính dữ liệu và **Playbook Khảo sát Thực địa** cho 6 biến số còn thiếu. | Thẩm định độ tin cậy nguồn tin & thực hiện Channel Check thực tế. |
| [04-roastery-sourcing-and-cx-revenue-model.md](./04-roastery-sourcing-and-cx-revenue-model.md) | Phân tích chuyên sâu **Mô hình Tự rang & Nhân xanh** (so sánh 4 tầng xưởng rang VN: Highlands, Milano, Là Việt, XLIII, Bosgaurus/Okkio + bài toán hòa vốn xưởng rang) và **Hành trình CX × Tối ưu Doanh thu** kèm 4 lát cắt Service Blueprint. | Hiểu rào cản cạnh tranh Farm-to-Cup và cỗ máy giữ chân không phá giá. |
| [service-blueprint/every-half-cx-blueprint.json](./service-blueprint/every-half-cx-blueprint.json) | Bộ dữ liệu **Service Blueprint & CX Handbook** song ngữ `VI | EN` (7 chặng, 6 actor, 28 atomic inventory items, Closed-loop Recovery & CX Scorecard). | Render bản đồ dịch vụ HTML Light-Theme độc lập bằng `render_blueprint.py`. |
| [data/every-half-consolidated-pnl.csv](./data/every-half-consolidated-pnl.csv) | Bảng P&L Hợp nhất Hằng tháng định dạng CSV (UTF-8) mở thẳng trong Excel / Google Sheets. | Tùy biến kịch bản tài chính trên bảng tính. |
| [data/every-half-unit-economics-by-variant.csv](./data/every-half-unit-economics-by-variant.csv) | Bảng P&L cấp cửa hàng theo 5 biến thể mặt bằng (47 cửa hàng) + bảng định lượng COGS theo SKU. | So sánh hiệu quả sinh lời từng loại mặt bằng & sản phẩm. |
| [data/every-half-balance-sheet-cashflow.csv](./data/every-half-balance-sheet-cashflow.csv) | Bảng Cân đối Kế toán (TT 99/2025) & Lưu chuyển Tiền tệ hằng tháng. | Theo dõi vốn lưu động mùa vụ cà phê & tốc độ tiêu tiền mở chuỗi. |

---

## 3. 7 Phát hiện Cốt lõi (Key Analytical Takeaways)

1. **Giải mã sản lượng thật từ Mã Cơ quan Thuế (`M1-YY-LY0RV-NNNNNNNNNNN`):** 2 hóa đơn GTGT khởi tạo từ máy tính tiền trên Scribd và 3 bill nhiệt iPOS xác nhận Every Half xuất hóa đơn máy tính tiền **1-1 với đơn POS**. Tổng lượng đơn toàn chuỗi tăng từ **`~1.054 đơn/ngày`** (đầu 2025) lên **`~3.622 đơn/ngày`** (tháng 1/2026) — **gấp `3,44 lần` YoY**, khớp tuyệt đối với công bố Series A (*"doanh thu tăng hơn 3 lần YoY"*).
2. **Nghịch lý COGS của chính sách "Miễn phí Oat Milk":** Tại TP.HCM, giá sỉ **Oatside Barista (`~6.200 đ / 180 ml`) rẻ hơn sữa tươi thanh trùng Meiji (`~9.700 đ / 180 ml`) tới `~36%`**. Cho khách đổi Oat Milk miễn phí vừa là đòn bẩy marketing mạnh, vừa giúp **giảm `~3.500 đ` COGS/ly**.
3. **Bí mật biên lợi nhuận `14%–16%` nằm ở Portfolio Mặt bằng Lai:** Nhóm **Office Lobby** (*The Hallmark, mPlaza*) cắt hoàn toàn ca tối (đóng cửa `18:00`, The Hallmark nghỉ CN) giúp nén tỷ lệ nhân sự xuống **`~16,6%`** và hoàn vốn CapEx chỉ **`~8–12 tháng`**; còn nhóm **Shophouse Hạng A** (*Sala, Vinhomes CP*) giữ dòng tiền mạnh cả 7 ngày (`220–250 đơn/ngày`) để đạt **Store EBIT `~15,3%`**.
4. **Đòn bẩy hoạt động (Operating Leverage) đã kích hoạt:** Ở quy mô 47 cửa hàng, tổng Store EBIT (`3,05 tỷ/tháng`) đã vượt chi phí HQ G&A (`2,25 tỷ/tháng`), đưa tập đoàn sang trạng thái **EBIT dương (`+1,15 tỷ/tháng`)**.
5. **Lý do gọi 8 triệu USD Series A dù cửa hàng có lãi:** Mục đích không phải "cứu lỗ vận hành", mà để tài trợ **Expansion CapEx mở ~20 quán/năm** (`~3,4 tỷ/tháng`), **vốn lưu động thu mua mùa vụ hạt nhân xanh** (tháng 11–2, lộ trình vùng trồng `8ha → 18ha → 50ha`), và **đầu tư hạ tầng/marketing mảng CPG xuất khẩu**.
6. **Xưởng rang kép & Lợi thế hạt nội địa so với thị trường tự rang VN:** Đặt máy **Loring S15 không khói** ngay tại Flagship Thảo Điền (> 600 m²) cùng vùng trồng nội địa giúp Every Half đứng riêng ở phân khúc *Scale-up Affordable Specialty* (47 quán, giá 50k–85k) — khác biệt hoàn toàn với nhà máy công nghiệp 500 tỷ của Highlands và nhóm nhập khẩu 100% giá 90k–300k+ như XLIII.
7. **Cỗ máy CX tối ưu doanh thu không phá giá:** Quầy mở **Modbar**, chính sách miễn phí Oat Milk, xuất HĐĐT VAT 8% trong 2 giờ, **Zalo Mini App** cùng **Loyalty kép** (*Mua 10 tặng 1* có kỳ hạn + 4 hạng `NEW → SOULMATE`) và mở rộng CPG giúp tăng tốc tần suất quay lại lẫn LTV mà vẫn bảo vệ biên gộp.

---

## 4. Hệ thống Nhãn Bằng chứng dùng xuyên suốt Bộ Tài liệu

- **`[T1: Fact]`** — Bằng chứng sơ cấp trực tiếp về Every Half (chứng từ hóa đơn/bill thật, công bố từ DSG/Openspace, cổng DN, `everyhalf.vn`, Google Maps, tin tuyển dụng Every Half, báo chí chuyên ngành).
- **`[T2: Proxy]`** — Giá thị trường thực tế tại TP.HCM 2025–2026 (giá sỉ nguyên liệu, giá thuê mặt bằng cùng tòa nhà/phân khu, giá máy pha/thi công, chuẩn kế toán Starbucks & F&B) dùng thay cho hợp đồng nội bộ không công bố.
- **`[T3: Assumption]`** — Giả định mô hình chưa có số sơ cấp trực tiếp (tỷ trọng Sales Mix, % kênh App giao hàng, doanh thu B2B/CPG, số dư chi tiết Balance Sheet).
