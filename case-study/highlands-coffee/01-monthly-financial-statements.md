# Báo cáo Tài chính Hợp nhất Hằng tháng & Unit Economics: Highlands Coffee (Stage 3)

* **Dự án:** `highlands-coffee` | **Quy mô vận hành (Run-Rate Q3/2026):** `1.117` cửa hàng (`983` tự vận hành + `134` nhượng quyền) + Nhà máy rang xay Cái Mép + CPG
* **Chuẩn trình bày:** P&L hợp nhất chuẩn **Starbucks Form 10-K (US GAAP)** · P&L cửa hàng chuẩn **USAR** · Bảng Cân đối Kế toán chuẩn **Thông tư 99/2025/TT-BTC**
* **Dữ liệu CSV chuẩn hóa:** [Consolidated P&L](./data/highlands-coffee-consolidated-pnl.csv) · [Unit Economics](./data/highlands-coffee-unit-economics-by-variant.csv) · [Balance Sheet & Cash Flow](./data/highlands-coffee-balance-sheet-cashflow.csv)
* **Hợp đồng kiểm định:** [contracts/stage3-finance.json](./contracts/stage3-finance.json)

---

## 1. Báo cáo Kết quả Kinh doanh Hợp nhất Hằng tháng (Consolidated Monthly P&L)

*(Đơn vị: tỷ VND — đối chiếu trực tiếp với chuẩn Starbucks FY2024 10-K và số liệu kiểm toán JFC)*

| Mã | Khoản mục (VI / EN) | Tháng (tỷ VND) | Quy năm (tỷ VND) | % Tổng DT thuần | Starbucks FY24 | Tầng | Ghi chú quản trị |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`1`** | **Tổng Doanh thu thuần** *(Total Net Revenues)* | **506,00** | **6.072,00** | **100,0%** | 100,0% | `[T1+T2+T3]` | Sau 8% VAT (NQ 204/2025) & ~6% chiết khấu |
| `1a` | — Bán lẻ 983 cửa hàng tự vận hành | 464,42 | 5.573,04 | 91,8% | 82,0% | `[T1+T2+T3]` | Bình quân 472,45 tr/quán/tháng × 983 quán |
| `1b` | — Nhượng quyền (134 quán) & CPG đóng gói | 41,58 | 498,96 | 8,2% | 18,0% | `[T2+T3]` | 16,04 tỷ nhượng quyền `V5` + 25,54 tỷ CPG |
| **`2`** | **Giá vốn & Phân phối (COGS)** | **-143,91** | **-1.726,92** | **-28,4%** | -30,9% | `[T2]` | Thấp hơn Starbucks 2,5 điểm % nhờ Cái Mép |
| `2a` | — COGS Bán lẻ 983 quán *(27,0% DT 1a)* | -125,20 | -1.502,40 | -24,7% | — | `[T2]` | Gồm hao hụt ~2,8% & rang xay tại Cái Mép |
| `2b` | — COGS Cung ứng Nhượng quyền & CPG *(45,0% DT 1b)* | -18,71 | -224,52 | -3,7% | — | `[T3]` | Hạt rang sỉ + bao bì/chiết khấu siêu thị |
| **`3`** | **Lợi nhuận gộp hợp nhất (Gross Profit)** | **362,09** | **4.345,08** | **71,6%** | 69,1% | Derived | Biên gộp riêng bán lẻ đạt **73,0%** |
| **`4`** | **Chi phí vận hành cửa hàng (Store OpEx)** | **-214,70** | **-2.576,40** | **-42,4%** | -42,0% | `[T2]` | Bằng 46,2% DT bán lẻ 983 quán |
| `4a` | — Nhân sự cửa hàng (*Total Loaded Labor*) | -76,64 | -919,68 | -15,1% | — | `[T1+T2]` | **16,5% DT bán lẻ** *(hệ số 1,30× cho FT)* |
| `4b` | — Tiền thuê mặt bằng & CAM (*Occupancy*) | -86,99 | -1.043,88 | -17,2% | — | `[T2]` | **18,7% DT bán lẻ** *(~88,5 tr/quán/tháng)* |
| `4c` | — OpEx kiểm soát được tại quán (*Controllable*) | -51,07 | -612,84 | -10,1% | — | `[T2+T3]` | **11,0% DT bán lẻ** *(điện, app ròng, POS)* |
| **`5`** | **Chi phí vận hành khác (CPG & Nhượng quyền)** | **-7,30** | **-87,60** | **-1,4%** | -1,5% | `[T3]` | Logistics CPG & hỗ trợ 134 quán nhượng quyền |
| **`5_SUB`** | **Contribution EBITDA** *(Pre-D&A & Pre-HQ)* | **140,09** | **1.681,08** | **27,7%** | 25,6% | Derived | Riêng 983 quán tạo Store EBITDA **124,51 tỷ** |
| **`6`** | **Khấu hao TSCĐ (D&A)** | **-40,88** | **-490,56** | **-8,1%** | -4,2% | `[T1+T2]` | Mở ~14 quán/tháng + Nhà máy Cái Mép 500 tỷ |
| `6a` | — Khấu hao 983 cửa hàng | -35,38 | -424,56 | -7,0% | — | `[T2]` | Store EBIT = **89,13 tỷ/tháng (19,2% DT quán)** |
| `6b` | — Khấu hao Nhà máy Cái Mép & HQ/ERP | -5,50 | -66,00 | -1,1% | — | `[T1+T2]` | Nhà máy PROBAT Đức + Dynamics 365 |
| **`7`** | **Chi phí Quản lý chung (HQ G&A)** | **-27,50** | **-330,00** | **-5,4%** | -7,0% | `[T2+T3]` | **Lợi thế quy mô 1.117 quán** nén HQ xuống 5,4% |
| **`8`** | **LỢI NHUẬN HOẠT ĐỘNG (EBIT)** | **71,71** | **860,52** | **14,2%** | 15,0% | Derived | Tiệm cận chuẩn Starbucks toàn cầu |
| **`8_MEMO`** | **Company EBITDA** *(EBIT + D&A)* | **112,59** | **1.351,08** | **22,3%** | 19,2% | Derived | **Khớp JFC 9T/2026 quy năm (~1.323 tỷ)** |
| **`9`** | **Thu nhập / (Chi phí) tài chính ròng** | **-3,50** | **-42,00** | **-0,7%** | — | `[T2+T3]` | Lãi vay Cái Mép & mở rộng trừ lãi tiền gửi |
| **`10`** | **Lợi nhuận trước thuế (EBT)** | **68,21** | **818,52** | **13,5%** | — | Derived | |
| **`11`** | **Thuế TNDN (CIT 20%)** | **-13,64** | **-163,68** | **-2,7%** | — | `[T1+T2]` | Thuế suất phổ thông 20% |
| **`12`** | **LỢI NHUẬN RÒNG (Net Income)** | **54,57** | **654,84** | **10,8%** | 10,4% | Derived | **Tương ứng 15,5× EV/EBITDA tại 800M USD** |

---

## 2. Unit Economics 4 Biến thể Tự vận hành (Chuẩn USAR — Triệu VND / quán / tháng)

*(Tổng 983 quán tự vận hành khớp 100% dòng `1a` = `464,42 tỷ/tháng`; 134 quán nhượng quyền `V5` hạch toán phí bản quyền & cung ứng trong dòng `1b`)*

| Biến thể (`Store Count`) | Net Sales | COGS (%) | Gross Profit | Loaded Labor (%) | **Prime Cost** | Ctrl OpEx | Rent (%) | **Store EBITDA (%)** | D&A | **Store EBIT (%)** | CapEx mới (tr) | **Payback (tháng)** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`V1` Mặt phố / Ngã tư** (`410`) | 496,65 | -134,10 *(27,0%)* | 362,55 | -81,95 *(16,5%)* | **43,5%** | -55,62 | -95,00 *(19,1%)* | **129,98** *(26,2%)* | -38,00 | **91,98** *(18,5%)* | 3.800 | **29,2** |
| **`V2` TTTM** (`245`) | 528,90 | -138,57 *(26,2%)* | 390,33 | -83,57 *(15,8%)* | **42,0%** | -57,12 | -110,00 *(20,8%)* | **139,64** *(26,4%)* | -40,00 | **99,64** *(18,8%)* | 3.400 | **24,3** |
| **`V3` Văn phòng & KĐT** (`230`) | 393,12 | -109,29 *(27,8%)* | 283,83 | -67,62 *(17,2%)* | **45,0%** | -43,24 | -64,00 *(16,3%)* | **108,97** *(27,7%)* | -30,00 | **78,97** *(20,1%)* | 2.500 | **22,9** |
| **`V4` Flagship & Kiosk/DT** (`98`) | 416,25 | -113,64 *(27,3%)* | 302,61 | -71,59 *(17,2%)* | **44,5%** | -44,12 | -65,00 *(15,6%)* | **121,90** *(29,3%)* | -31,68 | **90,22** *(21,7%)* | 2.650 | **21,7** |
| **Bình quân 1 quán (`983`)** | **472,45** | **-127,37** *(27,0%)* | **345,08** | **-77,97** *(16,5%)* | **43,5%** | **-51,95** | **-88,49** *(18,7%)* | **126,67** *(26,8%)* | **-36,00** | **90,67** *(19,2%)* | **3.281** | **25,9** |
| **TỔNG 983 QUÁN (tỷ/tháng)** | **464,42** | **-125,20** | **339,21** | **-76,64** | **43,5%** | **-51,07** | **-86,99** | **124,51** | **-35,38** | **89,13** | **3.225,7 tỷ** | **25,9** |

> **Ghi chú về `V5` (134 quán Nhượng quyền VN & Philippines):** Tạo ~53,47 tỷ System-Wide Sales/tháng (`399 tr/quán`), giúp công ty mẹ ghi nhận **~16,04 tỷ doanh thu/tháng** (royalty + cung ứng hạt rang/nguyên liệu) với **0 VND CapEx và 0 VND rủi ro thuê mặt bằng** trên bảng cân đối.

---

## 3. Bảng Cân đối Kế toán (Thông tư 99/2025/TT-BTC) & Lưu chuyển Tiền tệ Tháng

### 3.1. Bảng Cân đối Kế toán Hợp nhất ước tính (Mốc Q3/2026 — tỷ VND)

| TÀI SẢN (Assets) | Số tiền | Tỷ trọng | NGUỒN VỐN (Liabilities & Equity) | Số tiền | Tỷ trọng |
| :--- | :---: | :---: | :--- | :---: | :---: |
| **A. Tài sản ngắn hạn** | **1.120,0** | **26,7%** | **C. Nợ phải trả (Liabilities)** | **1.850,0** | **44,0%** |
| Tiền & tiền gửi ngắn hạn `[T2+T3]` | 650,0 | 15,5% | Phải trả người bán (AP 30–45 ngày) `[T2+T3]` | 390,0 | 9,3% |
| Phải thu ngắn hạn (AR App/CPG/V5) `[T3]` | 145,0 | 3,5% | Phải trả người lao động (Lương + T13 + BHXH) | 185,0 | 4,4% |
| Hàng tồn kho (Nhân xanh Cái Mép + quán) | 260,0 | 6,2% | Thuế & các khoản phải nộp NN (VAT 8% + CIT) | 125,0 | 3,0% |
| Trả trước NH & VAT khấu trừ `[T3]` | 65,0 | 1,5% | Doanh thu chưa thực hiện & Cọc nhượng quyền | 110,0 | 2,6% |
| **B. Tài sản dài hạn** | **3.080,0** | **73,3%** | Vay tài chính NH & DH (Cái Mép & mở rộng) | 1.040,0 | 24,8% |
| TSCĐ hữu hình ròng (Net PP&E) `[T1+T2]` | 2.120,0 | 50,5% | **D. Vốn chủ sở hữu (Equity)** | **2.350,0** | **56,0%** |
| Tiền đặt cọc thuê mặt bằng dài hạn `[T2]` | 310,0 | 7,4% | Vốn góp & Thặng dư vốn (VTI 51% / JFC 49%) | 950,0 | 22,6% |
| Cải tạo DH, Đất KCN Phú Mỹ II & ERP | 650,0 | 15,5% | Lợi nhuận sau thuế chưa phân phối lũy kế | 1.400,0 | 33,3% |
| **TỔNG CỘNG TÀI SẢN** | **4.200,0** | **100,0%** | **TỔNG CỘNG NGUỒN VỐN** | **4.200,0** | **100,0%** |

*Kiểm định cân đối (`HG-03`): `Assets (4.200,0) === Liabilities (1.850,0) + Equity (2.350,0)` (sai số `0,000 tỷ`). Tỷ lệ **Debt / EBITDA năm = 0,77×** — bảng cân đối siêu lành mạnh sẵn sàng IPO Q1/2027.*

### 3.2. Lưu chuyển Tiền tệ Tháng (Monthly Cash Flow — tỷ VND)

| Dòng tiền | Tháng (tỷ VND) | Quy năm (tỷ VND) | Diễn giải |
| :--- | :---: | :---: | :--- |
| Company EBITDA hợp nhất | +112,59 | +1.351,08 | Tỷ lệ biên EBITDA **22,3%** |
| Lãi vay ròng thực chi | -3,50 | -42,00 | Trên dư nợ ròng ~390 tỷ *(1.040 vay − 650 tiền)* |
| Thuế TNDN thực nộp & Vốn lưu động ròng | -9,09 | -109,08 | Thuế (-13,64) được đệm bởi +4,55 Negative WC |
| **TỔNG DÒNG TIỀN HOẠT ĐỘNG (OCF)** | **+100,00** | **+1.200,00** | **Tỷ lệ chuyển đổi tiền mặt OCF/EBITDA = 88,8%** |
| Expansion CapEx & Cọc (~14 quán mới/tháng) | -50,40 | -604,80 | Khớp tốc độ mở ròng 132 quán/9T 2026 |
| Maintenance & Refurbishment CapEx (983 quán) | -8,35 | -100,20 | ~1,8% doanh thu bán lẻ cải tạo định kỳ |
| Mở rộng Nhà máy Cái Mép & ERP/CPG | -6,25 | -75,00 | Hạ tầng chuẩn bị IPO Q1/2027 |
| **TỔNG DÒNG TIỀN ĐẦU TƯ (CFI)** | **-65,00** | **-780,00** | |
| **DÒNG TIỀN TỰ DO (FCF = OCF + CFI)** | **+35,00** | **+420,00** | **Tự tài trợ 100% mở 168 quán/năm & dư 420 tỷ/năm!** |

---

## 4. Đối chiếu Kiểm chéo (`MG-03`) & Ma trận Độ nhạy (`MG-05`)

### 4.1. Triangulation (`MG-03`) với Mỏ neo Kiểm toán & Đối thủ
1. **Khớp sát JFC Audited EBITDA (sai lệch `0,1 điểm %`):** Mô hình Bottom-Up cho **Company EBITDA = 112,59 tỷ/tháng (1.351,1 tỷ/năm, biên 22,3%)**, khớp sát với JFC công bố **FY 2025 (1.097 tỷ / biên 22,18% trên DT SuperFoods 4.946 tỷ)** và **9T/2026 (992 tỷ, +25,2% YoY → quy năm ~1.323 tỷ)** `[T1: Fact]`.
2. **Giải trình độ lệch >3 điểm % so với Starbucks FY24 (D&A `-8,1%` vs `-4,2%`):** Độ lệch `3,9 điểm %` ở dòng Khấu hao xuất phát từ tốc độ tăng trưởng số cửa hàng thực tế của Highlands (`~+15%/năm`, mở mới ~14 quán/tháng) cộng với **Nhà máy Cái Mép 500 tỷ** vừa đưa vào sử dụng từ tháng 04/2025 — cao gấp nhiều lần nhịp mở mới bão hòa của Starbucks toàn cầu.
3. **Giải trình định giá 800 triệu USD (09/2026):** Tại mức giá VTI mua lại 11% cổ phần SF Vũng Tàu (2.300 tỷ VND → định giá vốn chủ ~21.000 tỷ VND), bội số định giá tương ứng **~15,5× EV/EBITDA** và **~32,1× P/E** — hoàn toàn hợp lý với một chuỗi đầu ngành có OCF 1.200 tỷ/năm, FCF dương +420 tỷ/năm và EBITDA tăng trưởng +25% YoY.

### 4.2. Điểm Hòa vốn & Ma trận Độ nhạy (`MG-05`)
* **Điểm hòa vốn Store EBIT (1 quán bình quân):** Với định phí tại quán (`Rent 88,49 + D&A 36,00 + phần cố định Labor/OpEx ~56,00 ≈ 180,5 tr/tháng`) và biên đóng góp biến đổi (`~57,3%`), một quán Highlands hòa vốn EBIT tại mốc **~315 triệu VND Net Sales/tháng (~10,5 triệu/ngày, ~136 đơn/ngày)** — thấp hơn tới **33,3%** so với doanh thu thực tế hiện tại (`472,45 tr/tháng`), tạo **biên an toàn (Margin of Safety) cực dày** giải thích vì sao Highlands sống sót qua COVID-19 và suy thoái 2024–2025!
* **Mốc kích hoạt Operating Leverage HQ:** Với định phí HQ G&A + D&A nhà máy (`~33 tỷ/tháng`), chuỗi vượt điểm hòa vốn tập đoàn ngay từ quy mô **~365 cửa hàng** (đạt được từ năm 2019–2020); từ mốc 500 → 1.117 quán, mỗi quán mới đóng góp thẳng ~85–90 triệu VND/tháng vào EBIT hợp nhất vì chi phí HQ tăng chậm hơn nhiều so với doanh thu.

#### Ma trận Độ nhạy Company EBITDA Tháng (tỷ VND) — Biến động Doanh thu/Quán vs Giá vốn COGS

| Biến động Doanh thu bán lẻ / quán | COGS Retail `-2%` *(25,0%)* | **COGS Base (`27,0%`)** | COGS Retail `+2%` *(29,0%)* | COGS Retail `+4%` *(31,0%)* |
| :--- | :---: | :---: | :---: | :---: |
| **Suy giảm `-15%`** *(401,6 tr/quán)* | 82,2 | **74,3** *(17,0%)* | 66,4 | 58,5 |
| **Suy giảm `-10%`** *(425,2 tr/quán)* | 95,4 | **87,1** *(19,0%)* | 78,7 | 70,3 |
| **Kịch bản Cơ sở (`0%`, 472,5 tr)** | 121,9 | **112,6** *(22,3%)* | 103,3 | 94,0 |
| **Tăng trưởng `+10%`** *(519,7 tr/quán)* | 148,3 | **138,1** *(25,0%)* | 127,9 | 117,7 |

*(Ngay cả trong kịch bản stress test nặng nhất: doanh thu/quán sụt mạnh -15% ĐỒNG THỜI giá nguyên liệu tăng sốc +4 điểm % lên 31%, Highlands Coffee vẫn tạo ra **+58,5 tỷ EBITDA/tháng ≈ 702 tỷ/năm** — chứng minh khả năng kháng sốc vượt trội của mô hình!)*
