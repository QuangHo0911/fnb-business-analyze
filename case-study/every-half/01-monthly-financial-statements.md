# Báo Cáo Tài Chính Hằng Tháng: Every Half Coffee Roasters (Cuối 2026 — Run-rate Quán Trưởng Thành)

> **Phạm vi & Chuẩn kế toán:** P&L hợp nhất đối chuẩn **Starbucks FY2024 Form 10-K**, P&L cấp quán theo **USAR**, Báo cáo Tình hình Tài chính `B01-DN` theo **Thông tư 99/2025/TT-BTC** *(**pre-IFRS 16** — chưa bắt buộc vốn hóa `ROU Asset` / `Lease Liability`)*.
> **Luật lao động VN từ `01/07/2025` (`Q1-A`):** FT áp **`1,32×`** (`21,5% BHXH + 2% KPCĐ` theo `Luật Công đoàn 50/2024/QH15` + `8,33% T13`) + giả định thận trọng **`50%` giờ part-time** đóng `23,5% BHXH/KPCĐ` (`Luật BHXH 41/2024/QH15`, `[T3]`).
> **Đồng bộ:** Khớp 1-1 với `data/every-half-{consolidated-pnl,unit-economics-by-variant,balance-sheet-cashflow}.csv`.

---

## PHẦN 1: BÁO CÁO KẾT QUẢ KINH DOANH HỢP NHẤT (CONSOLIDATED P&L — Tỷ VNĐ)

| Khoản mục | Tháng | Quy năm | % DT | Starbucks FY24 %* | Tầng & Ghi chú |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1. Tổng Doanh thu thuần (Net Revenues)** | **22,00** | **264,00** | **100,0%** | **100,0%** | `[T1+T2+T3]` Sau VAT 8% & ~4% chiết khấu |
| ↳ *1a. Bán lẻ 47 cửa hàng (run-rate)* | `20,00` | `240,00` | `90,9%` | `82,0%` | `[T1+T2]` `425,5 tr/quán/tháng` × 47 *(xem Maturity Bridge)* |
| ↳ *1b. B2B & CPG đóng gói* | `2,00` | `24,00` | `9,1%` | `18,0%` | `[T3]` *Ước cần `45–64 tấn` nhân xanh/năm ở giá sỉ `450–650k/kg` rang* |
| **2. Giá vốn & Phân phối (COGS)** | **(7,20)** | **(86,40)** | **32,7%** | **30,9%** | `[T2]` Gồm `6,10B` bán lẻ (`30,5%`) + `1,10B` B2B/CPG (`55,0%`) |
| **3. Lợi nhuận gộp (Gross Profit)** | **14,80** | **177,60** | **67,3%** | **69,1%** | `[T1/T2]` **Bán lẻ đạt `69,5%`** |
| **4. Chi phí vận hành cửa hàng (Store OpEx)** | **(9,80)** | **(117,60)** | **44,5%** | **42,0%** | **Bằng `49,0%` DT bán lẻ 47 quán** |
| ↳ *4a. Nhân sự cửa hàng (Total Loaded Labor)* | *(3,80)* | *(45,60)* | *17,3%* | — | `[T1+T2]` **`19,0%` DT quán** *(FT `1,32×` + 50% PT BHXH/KPCĐ; blended `1,275×` trên `2,98B` gross)* |
| ↳ *4b. Tiền thuê mặt bằng & CAM (Occupancy)* | *(3,10)* | *(37,20)* | *14,1%* | — | `[T2]` `15,5%` DT quán *(pre-IFRS 16)* |
| ↳ *4c. OpEx kiểm soát được tại quán* | *(2,90)* | *(34,80)* | *13,2%* | — | `[T2+T3]` `14,5%` DT quán *(phí app tính trên **Gross có VAT**)* |
| **5. Chi phí vận hành khác (B2B/CPG)** | **(0,35)** | **(4,20)** | **1,6%** | **1,5%** | `[T3]` Logistics & hỗ trợ bán hàng B2B/CPG |
| **↳ TỔNG PHỤ: CONTRIBUTION EBITDA** | **4,65** | **55,80** | **21,1%** | **25,6%** | *(Riêng 47 quán: **Store EBITDA = `4,10 tỷ` / `20,5%`**)* |
| **6. Khấu hao (Depreciation & Amortization)** | **(1,47)** | **(17,64)** | **6,7%** | **4,2%** | **Đồng bộ tuổi thọ `60–84 tháng` với `PP&E` trên `B01-DN`** |
| ↳ *6a. Khấu hao 47 cửa hàng (`5,75%` DT quán)* | *(1,15)* | *(13,80)* | *5,2%* | — | `[T1+T2]` **→ Store EBIT = `2,95 tỷ` (`14,75%` DT quán)** |
| ↳ *6b. Khấu hao 2 xưởng rang & HQ (`23,0B / 72 th`)* | *(0,32)* | *(3,84)* | *1,5%* | — | `[T1+T2]` *Đã sửa từ `0,20B` (150 tháng) về `0,32B` (72 tháng)* |
| **7. Chi phí Quản lý chung (G&A / HQ)** | **(2,25)** | **(27,00)** | **10,2%** | **7,0%** | `[T1+T2/T3]` ~45 nhân sự HQ (`1,45tỷ`) + MKT/VP/IT (`0,80tỷ`) |
| **8. LỢI NHUẬN HOẠT ĐỘNG (EBIT)** | **+0,93** | **+11,16** | **+4,2%** | **14,4%*** | *`100−30,9−42,0−1,5−4,2−7,0 = 14,4%` (10-K GAAP `15,0%` gồm `+0,6 pp` thu nhập liên kết)* |
| *↳ Chỉ tiêu bổ sung: Company EBITDA (`EBIT + D&A`)* | *+2,40* | *+28,80* | *+10,9%* | *19,2%* | Pre-IFRS 16 |
| **9. Thu nhập tài chính ròng (Net Interest Income)** | **+0,55** | **+6,60** | **+2,5%** | — | `[T2/T3]` Lãi tiền gửi ~`4,5%/năm` trên `~155 tỷ` tiền mặt |
| **10. Lợi nhuận trước thuế (EBT)** | **+1,48** | **+17,76** | **+6,7%** | — | — |
| **11. Thuế TNDN (CIT — tạm tính 20%)** | **(0,30)** | **(3,60)** | **(1,4%)** | — | `[T2]` *Thực tế có thể = `0` nếu còn lỗ lũy kế 2021–2025* |
| **12. LỢI NHUẬN RÒNG (Net Income)** | **+1,18** | **+14,16** | **+5,4%** | **10,4%** | *(Nếu bù trừ lỗ lũy kế: `+1,48 tỷ/tháng` / `6,7%`)* |

> **Kiểm chứng chéo mỏ neo nhà đầu tư:** Store EBIT bình quân 47 cửa hàng trưởng thành (run-rate) đạt **`2,95 / 20,00 = 14,75%`**, nằm trong dải **`mid-teens (14% – 16%)`** do **DSG Consumer Partners** công bố tháng 7/2026 `[T1: Fact]`. *(Lưu ý: `20/47` quán mới mở trong 2026 chưa đạt công suất ổn định — xem bảng Maturity Bridge ở Phần 2.1.)*

---

## PHẦN 2: UNIT ECONOMICS 5 VARIANTS (CHUẨN USAR — Triệu VNĐ / quán / tháng)

| Chỉ tiêu | 1. Office Lobby (`10`) | 2a. Shophouse A (`4`) | 2b. Shophouse TC (`10`) | 3. Townhouse (`11`) | 4. Hospitality/Kiosk (`12`) | **Tổng / BQ 47 quán** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Doanh thu thuần** | **370,0** | **700,0** | **410,0** | **580,0** | **251,7** | **425,5** *(`20,00 tỷ`)* |
| **2. COGS** | (109,2) *(29,5%)* | (217,0) *(31,0%)* | (127,1) *(31,0%)* | (179,8) *(31,0%)* | (74,2) *(29,5%)* | **(129,8)** *(`30,5%` \| `6,10 tỷ`)* |
| **3. Lợi nhuận gộp** | **260,8** *(70,5%)* | **483,0** *(69,0%)* | **282,9** *(69,0%)* | **400,2** *(69,0%)* | **177,4** *(70,5%)* | **295,7** *(`69,5%` \| `13,90 tỷ`)* |
| **4. Loaded Labor (`Q1-A`)** | (63,1) *(17,0%)* | (130,1) *(18,6%)* | (80,0) *(19,5%)* | (110,2) *(19,0%)* | (53,0) *(21,1%)* | **(80,9)** *(`19,0%` \| `3,80 tỷ`)* |
| **↳ PRIME COST** | **46,5%** | **49,6%** | **50,5%** | **50,0%** | **50,6%** | **49,5%** |
| **5. Controllable OpEx** | (45,9) *(12,4%)* | (98,0) *(14,0%)* | (61,5) *(15,0%)* | (87,0) *(15,0%)* | (39,8) *(15,8%)* | **(61,7)** *(`14,5%` \| `2,90 tỷ`)* |
| **6. Rent / CAM** | (55,5) *(15,0%)* | (112,0) *(16,0%)* | (65,6) *(16,0%)* | (92,8) *(16,0%)* | (35,0) *(13,9%)* | **(66,0)** *(`15,5%` \| `3,10 tỷ`)* |
| **7. STORE EBITDA** | **96,4** *(26,1%)* | **142,9** *(20,4%)* | **75,8** *(18,5%)* | **110,2** *(19,0%)* | **49,6** *(19,7%)* | **87,2** *(`20,5%` \| `4,10 tỷ`)* |
| **8. Khấu hao CapEx** | (22,2) *(6,0%)* | (40,6) *(5,8%)* | (25,0) *(6,1%)* | (31,8) *(5,5%)* | (13,8) *(5,5%)* | **(24,5)** *(`5,75%` \| `1,15 tỷ`)* |
| **9. STORE EBIT** | **74,2** *(20,1%)* | **102,3** *(14,6%)* | **50,8** *(12,4%)* | **78,4** *(13,5%)* | **35,8** *(14,2%)* | **62,8** *(`14,75%` \| `2,95 tỷ`)* |
| **CapEx / quán** | `800 tr` | `1.950 tr` | `1.200 tr` | `1.530 tr` | `660 tr` | `~1.118 tr` *(`52,55 tỷ`)* |
| **Payback giản đơn** | **~8,3 th** | **~13,6 th** | **~15,8 th** | **~13,9 th** | **~13,3 th** | **~12,8 th** |

### 2.1. Cầu nối Tuổi quán — Ramp-up Maturity Bridge (`Q5-A`, `[T3: Assumption]`)
Chuỗi mở rộng từ `27` quán (cuối 2025) → `36` (T7/2026) → `47` (T12/2026), tức **`43%` (20 quán)** mở trong 2026 và **`23%` (11 quán)** `<5 tháng tuổi`. Mô hình P&L chính ở Phần 1 phản ánh **công suất trưởng thành (`run-rate`)** — khi tính ramp-up thực tế tháng 12/2026:

| Nhóm tuổi quán | Số quán | Tỷ trọng | Hệ số doanh thu thực tế `[T3]` | Ghi chú biên Store EBIT thực tế |
| :--- | :---: | :---: | :---: | :--- |
| **Trưởng thành** *(mở trước 2026)* | `27` | `57,4%` | `100%` | Đạt dải `14%–16%` (mỏ neo *mature store* DSG) |
| **Đang ổn định** *(mở T1–T7/2026)* | `9` | `19,1%` | `~85%` | Thấp hơn ~3–4 pp do định phí thuê/D&A |
| **Mới khai trương** *(mở T8–T12/2026, `<5 tháng`)* | `11` | `23,4%` | `~65%–70%` | Chưa phủ kín định phí; có thể tiệm cận hòa vốn/lỗ nhẹ ban đầu |

---

## PHẦN 3: BÁO CÁO TÌNH HÌNH TÀI CHÍNH `B01-DN` (`TT 99/2025/TT-BTC` — pre-IFRS 16)

*(Số dư ước tính tại `31/12/2026` | Đơn vị: **Tỷ VNĐ** | Đã phân loại rõ `PP&E` vs `Trả trước dài hạn` để khớp `D&A`)*

| TÀI SẢN (Assets) | Số dư | Tỷ trọng | NGUỒN VỐN (Liabilities & Equity) | Số dư | Tỷ trọng |
| :--- | :---: | :---: | :--- | :---: | :---: |
| **A. TÀI SẢN NGẮN HẠN** | **178,0** | **62,5%** | **A. NỢ PHẢI TRẢ** | **35,0** | **12,3%** |
| 1. Tiền & Tiền gửi ngắn hạn | `155,0` | 54,4% | 1. Phải trả người bán (AP) | `15,0` | 5,3% |
| 2. Phải thu ngắn hạn (AR) | `7,0` | 2,5% | 2. Phải trả người lao động (Lương + T13 + BHXH + `2% KPCĐ`) | `8,5` | 3,0% |
| 3. Hàng tồn kho *(nhân xanh + kho 47 quán)* | `14,0` | 4,9% | 3. Thuế & các khoản phải nộp NN (VAT 8%) | `3,0` | 1,1% |
| 4. Chi phí trả trước NH / VAT khấu trừ | `2,0` | 0,7% | 4. Doanh thu chưa thực hiện & Khác | `3,5` | 1,2% |
| **B. TÀI SẢN DÀI HẠN** | **107,0** | **37,5%** | **5. Vay tài chính ngắn hạn (`B01-DN`, vốn lưu động mùa vụ)** | **`5,0`** | **1,8%** |
| **1. TSCĐ hữu hình ròng (Net PP&E, pre-IFRS 16)** | **`60,0`** | **21,1%** | **B. VỐN CHỦ SỞ HỮU** | **250,0** | **87,7%** |
| *(NG `75,55 tỷ` = `52,55B` 47 quán + `23,0B` 2 xưởng/HQ − KH `15,55B`)* | | | 1. Vốn góp & Thặng dư vốn cổ phần | `295,0` | 103,5% |
| 2. Tiền đặt cọc mặt bằng dài hạn | `12,0` | 4,2% | 2. Lỗ lũy kế (2021–2025) | `(45,0)` | (15,8%) |
| **3. Trả trước dài hạn / Cải tạo, Vùng trồng & ERP** | **`35,0`** | **12,3%** | | | |
| **TỔNG CỘNG TÀI SẢN** | **285,0** | **100,0%** | **TỔNG CỘNG NGUỒN VỐN** | **285,0** | **100,0%** |

### Thanh khoản & Vốn lưu động
- **Current Ratio toàn phần (`B01-DN`):** `178,0 / 35,0` *(đã gồm `5,0 tỷ` vay ngắn hạn mùa vụ)* = **`5,09×`** *(đã sửa từ `5,93×`)*.
- **Operating Working Capital (loại trừ tiền gọi vốn & vay):** `(7,0 + 14,0 + 2,0) − (15,0 + 8,5 + 3,0 + 3,5)` = **`-7,0 tỷ`** (`Operating Current Ratio = 0,77×` — bình thường với chuỗi cà phê thu tiền mặt ngay có `OCF` dương; xem phần phân tích mở rộng tại `knowledge/fnb-business-finance/how-to-read-fnb-financials.md`).

---

## PHẦN 4: BÁO CÁO LƯU CHUYỂN TIỀN TỆ HẰNG THÁNG (MONTHLY CASH FLOW)

| Dòng tiền hằng tháng (Tỷ VNĐ/tháng) | Số tiền | Diễn giải |
| :--- | :---: | :--- |
| **I. DÒNG TIỀN TỪ HOẠT ĐỘNG KINH DOANH (OCF)** | **`+2,34`** | **Tự gánh `90,0%` Expansion CapEx (`2,60 tỷ`)** |
| • Company EBITDA hợp nhất | `+2,40` | EBIT (`+0,93`) + D&A (`+1,47`) |
| • Lãi tiền gửi thực nhận | `+0,55` | Từ `~155 tỷ` tiền gửi ngắn hạn |
| • Biến động vốn lưu động mùa vụ & thuế thực nộp | `(0,61)` | Dự phòng mùa vụ hạt xanh & thuế (`-0,30`) |
| **II. DÒNG TIỀN TỪ HOẠT ĐỘNG ĐẦU TƯ (CFI)** | **`(3,40)`** | **Gồm cả duy tu & CPG/vùng trồng** |
| • Expansion CapEx + Cọc mở mới (`~1,67 quán/tháng`) | `(2,60)` | `~1,40 tỷ` CapEx + `~0,16 tỷ` cọc / quán mới |
| • Maintenance CapEx (47 quán cũ) | `(0,20)` | ~`1%` DT bán lẻ |
| • Đầu tư Xưởng rang, CPG xuất khẩu & Vùng trồng | `(0,60)` | Giải ngân vốn Series A |
| **III. DÒNG TIỀN TỰ DO (FCF = OCF + CFI)** | **`(1,06)`** | **Đốt ròng `~42.000 USD/tháng` · Runway > 5 năm** |

---

## PHẦN 5: PHÂN TÍCH ĐỘ NHẠY BÁN CỐ ĐỊNH (SEMI-FIXED — COMPANY EBIT / THÁNG)

Khác với giả định cũ cho 100% lương và OpEx biến đổi tuyến tính, bảng dưới tách **`60%` nhân sự (quản lý/trưởng ca/ca sàn)** và **`50%` Controllable OpEx** là **định phí bán cố định** (`40%` nhân sự & `50%` OpEx biến đổi theo doanh thu). Định phí tổng gồm Thuê `3,10` + D&A `1,47` + G&A `2,25` + `60%` Labor `2,28` + `50%` OpEx `1,45` − B2B/CPG contrib `0,55` = **`10,00 tỷ/tháng`**; biên đóng góp biến đổi cơ sở = **`54,65%`**.

| DT thuần TB / quán / tháng<br>*(Tổng DT 47 quán)* | COGS `28,5%` | **COGS `30,5%` (Cơ sở)** | COGS `32,5%` | COGS `34,5%` |
| :--- | :---: | :---: | :---: | :---: |
| **360 tr** *(16,92 tỷ)* | `(0,41) tỷ` | `(0,75) tỷ` | `(1,09) tỷ` | `(1,43) tỷ` |
| **390 tr** *(18,33 tỷ — sát hòa vốn)* | `+0,39 tỷ` | **`+0,02 tỷ`** *(Hòa vốn)* | `(0,35) tỷ` | `(0,72) tỷ` |
| **425,5 tr** ***(Cơ sở: 20,00 tỷ)*** | **`+1,33 tỷ`** | **`+0,93 tỷ` (`+4,2%`)** | **`+0,53 tỷ`** | **`+0,13 tỷ`** |
| **460 tr** *(21,62 tỷ)* | `+2,25 tỷ` | `+1,82 tỷ` | `+1,39 tỷ` | `+0,95 tỷ` |

*(Điểm hòa vốn EBIT cấp tập đoàn bán cố định nằm quanh **`~389 triệu/quán/tháng`** — tăng từ mức `~360 triệu` của giả định tuyến tính cũ, vùng đệm an toàn còn **`~8,5%`** so với run-rate `425,5 triệu`.)*
