# Bộ Báo Cáo Tài Chính Tháng Hợp Nhất: Highlands Coffee (Stage 3 — Q3/2026)

* **Chuẩn cấu trúc:** Hợp nhất theo mô hình **Starbucks FY2024 Form 10-K**, cấp cửa hàng theo **USAR**, Bảng Cân đối Kế toán `B01-DN` theo **Thông tư 99/2025/TT-BTC** *(lưu ý: VAS/TT 99/2025 **chưa bắt buộc** vốn hóa tài sản quyền sử dụng `ROU Asset` / `Lease Liability` kiểu IFRS 16 — mọi số thuê mặt bằng dưới đây là **pre-IFRS 16**).*
* **Luật lao động VN từ `01/07/2025` (`Q1-A`):** Đã cộng **`2%` Kinh phí công đoàn** (`Luật Công đoàn 50/2024/QH15`) nâng hệ số tải FT lên **`1,32×`** và giả định thận trọng **`50%` giờ part-time** chạm ngưỡng đóng **BHXH/KPCĐ `23,5%`** (`Luật BHXH 41/2024/QH15`, gắn `[T3]`).
* **Đồng bộ:** Khớp 1-1 với `data/highlands-coffee-{consolidated-pnl,unit-economics-by-variant,balance-sheet-cashflow}.csv`.

---

## 1. P&L Hợp nhất Hằng tháng (Consolidated Monthly P&L — Tỷ VND)

| Mã | Khoản mục | Tháng | Quy năm | % DT | Starbucks FY24 %* | Tầng | Ghi chú |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`1`** | **Tổng Doanh thu thuần** *(Total Net Revenues)* | **506,00** | **6.072,00** | **100,0%** | 100,0% | `[T1+T2+T3]` | Sau 8% VAT (NQ 204/2025) & ~6% chiết khấu |
| `1a` | — Bán lẻ 983 cửa hàng tự vận hành | 464,42 | 5.573,04 | 91,8% | 82,0% | `[T1+T2+T3]` | Bình quân 472,45 tr/quán/tháng × 983 quán |
| `1b` | — Nhượng quyền (134 quán) & CPG đóng gói | 41,58 | 498,96 | 8,2% | 18,0% | `[T2+T3]` | 16,04 tỷ nhượng quyền `V5` + 25,54 tỷ CPG |
| **`2`** | **Giá vốn & Phân phối (COGS)** | **-143,91** | **-1.726,92** | **-28,4%** | -30,9% | `[T2]` | Lợi thế vùng Robusta & Nhà máy Cái Mép |
| `2a` | — COGS Bán lẻ 983 quán *(27,0% DT 1a)* | -125,20 | -1.502,40 | -24,7% | — | `[T2]` | Hao hụt ~2,8%; bán lẻ ~921 tấn rang/năm (~9,2% CS GĐ1 Cái Mép) |
| `2b` | — COGS Cung ứng Nhượng quyền & CPG *(45,0% DT 1b)* | -18,71 | -224,52 | -3,7% | — | `[T3]` | Hạt rang sỉ + bao bì/chiết khấu kênh MT |
| **`3`** | **Lợi nhuận gộp hợp nhất (Gross Profit)** | **362,09** | **4.345,08** | **71,6%** | 69,1% | Derived | Biên gộp riêng bán lẻ đạt **73,0%** |
| **`4`** | **Chi phí vận hành cửa hàng (Store OpEx)** | **-217,70** | **-2.612,40** | **-43,0%** | -42,0% | `[T2]` | Bằng 46,9% DT bán lẻ (sau luật `01/07/2025`) |
| `4a` | — Nhân sự cửa hàng (*Total Loaded Labor*) | -79,64 | -955,68 | -15,7% | — | `[T1+T2]` | **17,1% DT 1a** *(FT `1,32×` + 50% PT BHXH/KPCĐ; blended `1,275×` trên `62,455B` gross)* |
| `4b` | — Tiền thuê mặt bằng & CAM (*Occupancy*) | -86,99 | -1.043,88 | -17,2% | — | `[T2]` | **18,7% DT 1a** *(pre-IFRS 16; ~88,5 tr/quán)* |
| `4c` | — OpEx kiểm soát được tại quán (*Controllable*) | -51,07 | -612,84 | -10,1% | — | `[T2+T3]` | **11,0% DT 1a** *(điện, app ròng, POS)* |
| **`5`** | **Chi phí vận hành khác (CPG & Nhượng quyền)** | **-7,30** | **-87,60** | **-1,4%** | -1,5% | `[T3]` | Logistics CPG & hỗ trợ 134 quán nhượng quyền |
| **`5_SUB`** | **Contribution EBITDA** *(Pre-D&A & Pre-HQ)* | **137,09** | **1.645,08** | **27,1%** | 25,6% | Derived | Riêng 983 quán tạo Store EBITDA **121,52 tỷ** |
| **`6`** | **Khấu hao TSCĐ (D&A)** | **-40,88** | **-490,56** | **-8,1%** | -4,2% | `[T1+T2]` | Mở ~14 quán/tháng + Nhà máy Cái Mép 500 tỷ |
| `6a` | — Khấu hao 983 cửa hàng | -35,38 | -424,56 | -7,0% | — | `[T2]` | Store EBIT = **86,13 tỷ/tháng (18,5% DT 1a)** |
| `6b` | — Khấu hao Nhà máy Cái Mép & HQ/ERP | -5,50 | -66,00 | -1,1% | — | `[T1+T2]` | Nhà máy PROBAT Đức + Dynamics 365 |
| **`7`** | **Chi phí Quản lý chung (HQ G&A)** | **-27,50** | **-330,00** | **-5,4%** | -7,0% | `[T2+T3]` | Quy mô 1.117 quán nén HQ xuống 5,4% |
| **`8`** | **LỢI NHUẬN HOẠT ĐỘNG (EBIT)** | **68,71** | **824,52** | **13,6%** | **14,4%*** | Derived | *`100−30,9−42,0−1,5−4,2−7,0 = 14,4%` (10-K GAAP `15,0%` gồm ~`+0,6 pp` thu nhập liên kết)* |
| **`8_MEMO`** | **Company EBITDA** *(EBIT + D&A, pre-IFRS 16)* | **109,59** | **1.315,08** | **21,7%** | 19,2% | Derived | Gần JFC 9T/2026 quy năm (~1.323 tỷ); *chờ thuyết minh pre/post-PFRS 16 gốc* |
| **`9`** | **Thu nhập / (Chi phí) tài chính ròng** | **-3,50** | **-42,00** | **-0,7%** | — | `[T2+T3]` | Lãi vay trừ lãi tiền gửi trên nợ ròng 390 tỷ |
| **`10`** | **Lợi nhuận trước thuế (EBT)** | **65,21** | **782,52** | **12,9%** | — | Derived | |
| **`11`** | **Thuế TNDN (CIT 20%)** | **-13,04** | **-156,48** | **-2,6%** | — | `[T1+T2]` | Thuế suất phổ thông 20% |
| **`12`** | **LỢI NHUẬN RÒNG (Net Income)** | **52,17** | **626,04** | **10,3%** | 10,4% | Derived | **Equity Value `20.909B` (`15,90×` EBITDA) · EV `21.299B` (`16,20×` EV/EBITDA)** |

---

## 2. Unit Economics 4 Biến thể Tự vận hành (Chuẩn USAR — Triệu VND / quán / tháng)

*(Tổng 983 quán tự vận hành khớp 100% các dòng `1a`, `2a`, `4a`, `4b`, `4c`, `6a`. Riêng `132` quán tự mở mới trong 9T/2026 chiếm `13,4%` mạng lưới owned chưa áp ramp-up curve riêng — `[T3]` cần kiểm chứng khi IPO Prospectus công bố.)*

| Biến thể (`Store Count`) | Net Sales | COGS (%) | Gross Profit | Loaded Labor (%) | **Prime Cost** | Ctrl OpEx | Rent (%) | **Store EBITDA (%)** | D&A | **Store EBIT (%)** | CapEx mới (tr) | **Payback giản đơn** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`V1` Mặt phố / Ngã tư** (`410`) | 496,65 | -134,10 *(27,0%)* | 362,55 | -85,15 *(17,1%)* | **44,1%** | -55,62 | -95,00 *(19,1%)* | **126,78** *(25,5%)* | -38,00 | **88,78** *(17,9%)* | 3.800 | **30,0 th** |
| **`V2` TTTM** (`245`) | 528,90 | -138,57 *(26,2%)* | 390,33 | -86,84 *(16,4%)* | **42,6%** | -57,12 | -110,00 *(20,8%)* | **136,37** *(25,8%)* | -40,00 | **96,37** *(18,2%)* | 3.400 | **24,9 th** |
| **`V3` Văn phòng & KĐT** (`230`) | 393,12 | -109,29 *(27,8%)* | 283,83 | -70,26 *(17,9%)* | **45,7%** | -43,24 | -64,00 *(16,3%)* | **106,33** *(27,0%)* | -30,00 | **76,33** *(19,4%)* | 2.500 | **23,5 th** |
| **`V4` Flagship & Kiosk/DT** (`98`) | 416,25 | -113,64 *(27,3%)* | 302,61 | -74,39 *(17,9%)* | **45,2%** | -44,12 | -65,00 *(15,6%)* | **119,10** *(28,6%)* | -31,68 | **87,42** *(21,0%)* | 2.650 | **22,3 th** |
| **Bình quân 1 quán (`983`)** | **472,45** | **-127,37** *(27,0%)* | **345,08** | **-81,02** *(17,1%)* | **44,1%** | **-51,95** | **-88,49** *(18,7%)* | **123,62** *(26,2%)* | **-36,00** | **87,62** *(18,5%)* | **3.281** | **26,5 th*** |
| **TỔNG 983 QUÁN (tỷ/tháng)** | **464,42** | **-125,20** | **339,21** | **-79,64** | **44,1%** | **-51,07** | **-86,99** | **121,52** | **-35,38** | **86,13** | **3.225,7 tỷ** | **26,5 th*** |

> **\*Phân biệt Hoàn vốn giản đơn vs Hoàn vốn tiền mặt thực:** `26,5 tháng` chỉ lấy `CapEx ÷ Store EBITDA` trước thuế. Nếu cộng **tiền cọc mặt bằng (`~315 tr/quán`)**, **thuế TNDN 20%**, **Maintenance CapEx (~1,8% DT)** và **phân bổ HQ G&A (`5,4%` DT)**, **hoàn vốn tiền mặt thực tế nằm trong dải `~38 – 48 tháng`** `[T3]`.
>
> **Ghi chú về `V5` (134 quán Nhượng quyền VN & Philippines) & Cái Mép:** Doanh số toàn hệ thống ~53,47 tỷ/tháng (`399 tr/quán`). Công ty mẹ ghi nhận `~16,04 tỷ/tháng` (**~30% doanh số**): nếu phí royalty chuẩn ~`6%` thì phần còn lại (~`24%` doanh số ≈ `~89%` COGS franchisee) là bán sỉ **hạt rang + trà/syrup/bao bì/máy pha** `[T3]`. Riêng **nhu cầu cà phê rang cho 983 quán bán lẻ** ước tính ~`921 tấn rang/năm` (≈ **`9,2%` công suất GĐ1 `10.000 tấn/năm` của Nhà máy Cái Mép**); phần dư ~`90%` dành cho CPG/RTD, nhượng quyền và xuất khẩu tương lai.

---

## 3. Bảng Cân đối Kế toán `B01-DN` (`TT 99/2025/TT-BTC` — pre-IFRS 16) & Lưu chuyển Tiền tệ Tháng

### 3.1. Bảng Cân đối Kế toán Hợp nhất ước tính (Mốc Q3/2026 — tỷ VND)

| TÀI SẢN (Assets) | Số tiền | Tỷ trọng | NGUỒN VỐN (Liabilities & Equity) | Số tiền | Tỷ trọng |
| :--- | :---: | :---: | :--- | :---: | :---: |
| **A. Tài sản ngắn hạn** | **1.120,0** | **26,7%** | **C. Nợ phải trả (Liabilities)** | **1.850,0** | **44,0%** |
| Tiền & tiền gửi ngắn hạn `[T2+T3]` | 650,0 | 15,5% | Phải trả người bán (AP **~81 ngày tổng COGS**, gồm nhà thầu thi công) `[T2+T3]` | 390,0 | 9,3% |
| Phải thu ngắn hạn (AR App/CPG/V5) `[T3]` | 145,0 | 3,5% | Phải trả người lao động (Lương + T13 + BHXH + 2% KPCĐ) | 185,0 | 4,4% |
| Hàng tồn kho (Nhân xanh Cái Mép + quán) | 260,0 | 6,2% | Thuế & các khoản phải nộp NN (VAT 8% + CIT) | 125,0 | 3,0% |
| Trả trước NH & VAT khấu trừ `[T3]` | 65,0 | 1,5% | Doanh thu chưa thực hiện & Cọc nhượng quyền | 110,0 | 2,6% |
| **B. Tài sản dài hạn** | **3.080,0** | **73,3%** | **Vay tài chính ngắn hạn (`B01-DN`)** `[T2+T3]` | **240,0** | **5,7%** |
| TSCĐ hữu hình ròng (Net PP&E, pre-IFRS 16) `[T1+T2]` | 2.120,0 | 50,5% | **Vay tài chính dài hạn (`B01-DN`)** `[T2+T3]` | **800,0** | **19,0%** |
| Tiền đặt cọc thuê mặt bằng dài hạn `[T2]` | 310,0 | 7,4% | **D. Vốn chủ sở hữu (Equity)** | **2.350,0** | **56,0%** |
| Cải tạo DH, Đất KCN Phú Mỹ II & ERP | 650,0 | 15,5% | Vốn góp & Thặng dư *(thỏa thuận 51% VTI / 49% JFC chờ closing)* | 950,0 | 22,6% |
| | | | Lợi nhuận sau thuế chưa phân phối *(chưa tách riêng NCI 49% JFC)* | 1.400,0 | 33,3% |
| **TỔNG CỘNG TÀI SẢN** | **4.200,0** | **100,0%** | **TỔNG CỘNG NGUỒN VỐN** | **4.200,0** | **100,0%** |

*Kiểm định cân đối (`HG-03`): `Assets (4.200,0) === Liabilities (1.850,0) + Equity (2.350,0)`. Tổng nợ vay `1.040 tỷ` tách rõ Ngắn hạn `240 tỷ` / Dài hạn `800 tỷ`; **`Debt / EBITDA năm = 0,79×`**. **Lưu ý TT 99/2025:** Chưa ghi nhận `ROU Asset` và `Lease Liability` như IFRS 16/PFRS 16 của JFC.*

### 3.2. Lưu chuyển Tiền tệ Tháng (Monthly Cash Flow — tỷ VND)

| Dòng tiền | Tháng (tỷ VND) | Quy năm (tỷ VND) | Diễn giải |
| :--- | :---: | :---: | :--- |
| Company EBITDA hợp nhất *(pre-IFRS 16)* | +109,59 | +1.315,08 | Tỷ lệ biên EBITDA **21,7%** |
| Lãi vay ròng thực chi | -3,50 | -42,00 | Trên nợ ròng ~390 tỷ *(1.040 vay − 650 tiền)* |
| Thuế TNDN thực nộp & Vốn lưu động ròng | -8,49 | -101,88 | Thuế (-13,04) đệm bởi +4,55 Negative WC |
| **TỔNG DÒNG TIỀN HOẠT ĐỘNG (OCF)** | **+97,60** | **+1.171,20** | **Tỷ lệ chuyển đổi tiền mặt OCF/EBITDA = 89,1%** |
| Expansion CapEx & Cọc (~14 quán mới/tháng) | -50,40 | -604,80 | Khớp tốc độ mở ròng 132 quán/9T 2026 |
| Maintenance & Refurbishment CapEx (983 quán) | -8,35 | -100,20 | ~1,8% DT bán lẻ cải tạo định kỳ |
| Mở rộng Nhà máy Cái Mép & ERP/CPG | -6,25 | -75,00 | Hạ tầng chuẩn bị IPO Q1/2027 |
| **TỔNG DÒNG TIỀN ĐẦU TƯ (CFI)** | **-65,00** | **-780,00** | |
| **DÒNG TIỀN TỰ DO (FCF = OCF + CFI)** | **+32,60** | **+391,20** | *Chưa tách **`CFF`** (trả gốc vay ngắn/dài hạn & cổ tức)* |

---

## 4. Đối chiếu Kiểm chéo (`MG-03`) & Ma trận Độ nhạy (`MG-05`)

1. **Đối chiếu JFC (nguyên tệ PHP & lưu ý PFRS 16):** Theo công bố JFC, EBITDA Highlands **2,48 tỷ PHP** (FY25) và **2,39 tỷ PHP** (9T/2026, +25,2% YoY). Tính đúng nguyên tệ PHP trên doanh thu SuperFoods (>11,9 tỷ PHP), tỷ số là **`20,84%`** *(không dùng VND đổi khác tỷ giá gây lệch +1,34 điểm % lên `22,18%`)*. Mô hình Việt Nam cho **`21,7%`** (`1.315 tỷ/năm`, pre-IFRS 16) — cần thuyết minh pre/post-PFRS 16 gốc trong báo cáo JFC Q3/2026 để xác nhận độ tương thích tuyệt đối.
2. **Định giá 800 triệu USD (09/2026):** Giá mua 11% SF Vũng Tàu (`2.300 tỷ`) xác lập **Equity Value = `20.909 tỷ VND` (`15,90×` Equity/EBITDA)**. Cộng **Net Debt = `390 tỷ`**, **Enterprise Value (EV) = `21.299 tỷ VND` → `16,20×` EV/EBITDA** *(và ~`33,4×` P/E sau luật lao động `01/07/2025`)*.
3. **Điểm hòa vốn Store EBIT (1 quán bình quân):** Với định phí quán (`Rent 88,49 + D&A 36,00 + phần cố định Labor/OpEx ~58,00 ≈ 182,5 tr/tháng`) và biên đóng góp biến đổi (`~56,7%`), một quán hòa vốn EBIT tại **~322 tr/tháng (~138 đơn/ngày)** — biên an toàn **`~31,9%`** so với mức `472,45 tr/tháng`.

#### Ma trận Độ nhạy Company EBITDA Tháng (tỷ VND)

| Biến động Doanh thu bán lẻ / quán | COGS `-2%` *(25,0%)* | **COGS Base (`27,0%`)** | COGS `+2%` *(29,0%)* | COGS `+4%` *(31,0%)* |
| :--- | :---: | :---: | :---: | :---: |
| **Suy giảm `-15%`** *(401,6 tr/quán)* | 79,2 | **71,3** *(16,3%)* | 63,4 | 55,5 |
| **Suy giảm `-10%`** *(425,2 tr/quán)* | 92,4 | **84,1** *(18,3%)* | 75,7 | 67,3 |
| **Kịch bản Cơ sở (`0%`, 472,5 tr)** | 118,9 | **109,6** *(21,7%)* | 100,3 | 91,0 |
| **Tăng trưởng `+10%`** *(519,7 tr/quán)* | 145,3 | **135,1** *(24,5%)* | 124,9 | 114,7 |
