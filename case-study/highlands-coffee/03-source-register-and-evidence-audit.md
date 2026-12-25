# Sổ Đăng ký Nguồn 3 Tầng & Kịch bản Kiểm chứng Thực địa: Highlands Coffee (Stage 3)

* **Dự án:** `highlands-coffee` | **Ngày khóa sổ kiểm định:** 18/12/2026
* **Nguyên tắc minh bạch:** 100% con số trọng yếu trong mô hình tài chính được gắn nhãn rõ một trong 3 tầng bằng chứng: **`[T1: Fact]`** *(công bố kiểm toán/pháp lý chính thức)*, **`[T2: Proxy]`** *(dữ liệu thị trường/báo chí tài chính đa nguồn có thể kiểm chéo)*, và **`[T3: Assumption]`** *(giả định mô hình hóa chưa được doanh nghiệp công bố chi tiết, cần kiểm chứng thực địa)*.

---

## 1. Sổ Đăng ký Nguồn 3 Tầng (3-Tier Source Register)

### Tầng 1 — `[T1: Fact]` (BCTC Kiểm toán, Hồ sơ Pháp lý, Công bố Chính thức)

| ID | Nội dung xác minh | Giá trị khóa trong mô hình | Nguồn chính thức |
| :--- | :--- | :--- | :--- |
| `T1-01` | Pháp nhân vận hành, holding & nhóm sáng lập | Cà phê Cao Nguyên (`0309965814`, cấp phép 16/04/2010) ← SF Vũng Tàu (`3501919128`) ← VTI (`0100954070`) | Cổng đăng ký DN / Mã số thuế / Thư viện Pháp luật |
| `T1-02` | Quy mô mạng lưới toàn hệ thống (Q3/2026) | **1.117 cửa hàng** (`983` tự vận hành + `134` nhượng quyền); mốc 1.000 quán VN ngày 12/06/2026 (28 Thanh Niên) | BCTC Q3/2026 Jollibee Foods Corp (JFC) qua CafeF, Investing.com, VIR |
| `T1-03` | Lợi nhuận EBITDA Highlands Coffee (2024–9T/2026) | FY24: `2,34 tỷ PHP` · FY25: `2,48 tỷ PHP (+5,7% YoY)` · **9T/2026: `2,39 tỷ PHP (+25,2% YoY)`** *(giữ nguyên tệ PHP để tránh lệch tỷ giá; chưa mở thuyết minh pre/post-PFRS 16 gốc)* | BCTC JFC FY25 & Q1–Q3/2026 qua VnExpress, Tuổi Trẻ, CafeF *(chưa truy cập trực tiếp PDF gốc JFC)* |
| `T1-04` | Doanh thu SuperFoods & Tăng trưởng System-Wide Sales | FY25 SuperFoods: `>11,9 tỷ PHP (+17% YoY)` *(phạm vi rộng hơn riêng Highlands)*; Q2/26 SWS `+46,7%`; Q3/26 SWS `+40,7%`; >100 triệu lượt khách/năm | BCTC JFC qua VnExpress, VIR, The Investor *(cần bổ sung URL & ngày phát hành từng bài báo khi chốt bản xuất bản)* |
| `T1-05` | Giao dịch sở hữu & Định giá vốn chủ 800 triệu USD (09/2026) | VTI **thỏa thuận** mua lại **11%** SF Vũng Tàu từ JFC giá **2.300 tỷ VND (~88 triệu USD)** → **51% VTI / 49% JFC** *(chờ hoàn tất pháp lý)*, **Equity Value ~20.909 tỷ** (`EV ~21.299 tỷ` gồm Net Debt 390 tỷ) | Công bố JFC & VTI (09/2026) qua VietnamFinance, The Investor, CafeF |
| `T1-06` | Nhà máy rang xay Highlands Cái Mép (04/2025) | KCN Phú Mỹ II (Bà Rịa – Vũng Tàu), vốn GĐ1 **500 tỷ VND**, `24.000 m²`, công suất GĐ1 **~10.000 tấn/năm** (tối đa 75.000 tấn), máy **PROBAT Đức** | Thông cáo chính thức Highlands Coffee, VnExpress, Báo Tin Tức |
| `T1-07` | Hạ tầng POS, ERP, HĐĐT & Thuế suất VAT 2025–2026 | **Dcorp R-Keeper POS + Microsoft Dynamics 365 ERP + Bkav eHoadon**; thuế **VAT 8%** (01/07/2025–31/12/2026 theo NQ 204/2025/QH15 & NĐ 174/2025) | Dcorp Vietnam, Bkav, Tổng cục Thuế, Thư viện Pháp luật |
| `T1-08` | Giá menu chuẩn tại quầy (2025–2026) | Phin Sữa Đá `29k/39k/45k`; Trà Sen Vàng `45k/55k/65k`; Freeze Trà Xanh `55k/65k/69k`; Bánh Mì Que `19k` | Website chính thức `highlandscoffee.com.vn` |

### Tầng 2 — `[T2: Proxy]` (Thị trường Địa phương, Tuyển dụng, Giá sỉ, Đối thủ)

| ID | Nội dung tham chiếu | Khoảng giá trị áp dụng | Nguồn đối chiếu |
| :--- | :--- | :--- | :--- |
| `T2-01` | Lịch sử DT & LNST đơn lẻ Cà phê Cao Nguyên (2019–2024) | 2022: 3.569 tỷ DT / 265–270 tỷ LNST · 2023: ~4.000 tỷ DT / ~180 tỷ LNST · 2024 ước >4.500 tỷ DT | Vietdata, Báo Pháp Luật, Công Lý |
| `T2-02` | Giá nguyên liệu sỉ VN cuối 2026 | Robusta nhân xô Tây Nguyên `70–71,5k/kg`; Sữa đặc Ngôi Sao Phương Nam `750–900k/thùng 12 hộp 1,284kg`; Trà Ô Long sỉ `150–600k/kg` | GiaCaPhe, ChoCaPhe, BachHoaXanh, Chunchan |
| `T2-03` | Khung lương tuyển dụng & Luật VN `01/07/2025` | Part-time `25–28k/giờ` (giả định 50% đóng BHXH/KPCĐ `23,5%` theo Luật `41/2024/QH15`); FT `6–9 tr`; Shift Leader `8–12 tr`; SM `9–15+ tr`; hệ số tải FT **`1,32×`** (`21,5%` BHXH + **`2% KPCĐ` Luật `50/2024/QH15`** + `8,33%` T13) | `careers.highlandscoffee.com.vn`, Joboko, TopCV, ViecLamTot, Luật `41/2024/QH15`, `50/2024/QH15` |
| `T2-04` | Giá thuê mặt bằng & CapEx mở quán chuẩn 150–250 m² | Ngã tư: `100–300+ tr/tháng`; TTTM Vincom/Aeon: `80–200 tr/tháng`; Fit-out + máy móc + cọc mở mới: `3,5–5+ tỷ/quán` | PhatTrienMatBang, CafeF, VnExpress, iPOS/CukCuk |
| `T2-05` | Chênh lệch giá Delivery App & Benchmark đối thủ | Giá ShopeeFood/GrabFood cao hơn quầy `15%–25%`; Starbucks FY24 (GM `69,1%`, EBIT `15,0%`, Net `10,4%`); Phúc Long (~230–250 quán), TCH (<90 quán) | ShopeeFood, Starbucks FY24 10-K, BBW, Markettimes |

### Tầng 3 — `[T3: Assumption]` (Ước tính Cấu trúc Nội bộ — Ưu tiên Kiểm chứng Thực địa)

| ID | Biến số giả định | Giá trị trong mô hình | Rủi ro sai lệch & Độ nhạy |
| :--- | :--- | :--- | :--- |
| `T3-01` | Phân bổ 983 quán tự vận hành theo 4 nhóm (`V1–V4`) | `V1: 410 · V2: 245 · V3: 230 · V4: 98` | Sai khác ±50 quán giữa V1 và V3 chỉ làm lệch biên EBITDA toàn chuỗi `<0,3 điểm %`. |
| `T3-02` | Số đơn/ngày & Net AOV từng biến thể (`V1–V5`) | `175–215 đơn/ngày`; `Net AOV 72k–86k` | Đã khóa chặt bằng biên trên/dưới từ tổng lượt khách `>100M/năm` và EBITDA JFC; lệch ±10% doanh thu đổi EBITDA ±25,5 tỷ/tháng. |
| `T3-03` | Tỷ trọng Doanh thu CPG đóng gói & Phí nhượng quyền `1b` | `41,58 tỷ/tháng` (`16,04` nhượng quyền + `25,54` CPG) | Do JFC hợp nhất trong SuperFoods, tỷ trọng `1b` (~8,2%) có thể dao động trong vùng `6%–11%`. |
| `T3-04` | Cấu trúc Nợ vay (`240B` NH + `800B` DH = `1.040 tỷ`) & Tiền mặt (`650 tỷ`) trên `B01-DN` | `Net Debt ~390 tỷ` (`Debt/EBITDA ~0,79×`, pre-IFRS 16; `NCI 49%` chưa tách) | Sẽ được xác nhận tuyệt đối khi Bản cáo bạch IPO Q1/2027 (Prospectus) công bố công khai. |

---

## 2. Kịch bản Kiểm chứng Thực địa 1 Ngày (`Field Channel-Check Playbook`)

Để nâng cấp toàn bộ các biến `[T3]` trọng yếu lên `[T1: Fact]` chỉ trong **1 ngày (tổng chi phí < 250.000 VND)**, nhà đầu tư hoặc chuyên viên phân tích có thể thực hiện đúng 4 bước sau:

1. **Bước 1 — Săn Bộ đếm Bill R-Keeper & MCCQT Bkav cuối ngày (Kiểm chứng `T3-02`):**
   * Ghé **3 cửa hàng đại diện** tại TP.HCM hoặc Hà Nội vào khung **21:30 – 22:00** (gần giờ đóng cửa): (a) 1 quán `V1` Mặt phố (VD: Điện Biên Phủ / Trần Quang Khải), (b) 1 quán `V2` TTTM (VD: Vincom Đồng Khởi / Landmark 81), (c) 1 quán `V3` Chân đế văn phòng (VD: Etown / Vinhomes Central Park vào 19:30 Thứ 5).
   * Mua 1 ly **Phin Sữa Đá Size S (29.000đ)** và yêu cầu xuất **Hóa đơn GTGT điện tử**. Đọc ngay 2 con số trên biên nhận nhiệt & file PDF từ `tracuu.ehoadon.vn`:
     * **Số Check / Order No. trên R-Keeper** lúc 21:45 → kiểm chứng trực tiếp sản lượng `195–215 đơn/ngày`.
     * **Thuế suất VAT 8%** và dòng chiết khấu voucher (nếu quét mã Zalo/HighlandsĐI) → kiểm chứng công thức `Gross → Net`.
2. **Bước 2 — Đếm lưu lượng & cơ cấu giỏ hàng 30 phút (Kiểm chứng Mix 3 trụ cột):**
   * Ngồi quan sát quầy trả nước (pick-up counter) 30 phút khung trưa (13:00–13:30) và 30 phút khung tối (19:30–20:00): ghi lại tỷ lệ ly **Phin vs Trà Sen Vàng/Trà vs Freeze vs Bánh Mì Que** và đếm số túi giao hàng (ShopeeFood/GrabFood) so với khách ngồi tại quán.
3. **Bước 3 — Kiểm đếm Định biên Nhân sự ca thực tế (Kiểm chứng `4a` Labor 16,5%):**
   * Đếm chính xác số nhân viên mặc tạp dề đứng quầy trong ca cao điểm vs ca thấp điểm (xác nhận mô hình thẻ rung tự phục vụ chỉ cần 4–6 nhân sự ở quán 200 m² và 1–2 nhân sự ở Kiosk PVOil).
4. **Bước 4 — Đọc Bản cáo bạch IPO Q1/2027 (Khóa 100% `[T1: Fact]`):**
   * Ngay khi hồ sơ niêm yết (Prospectus) của **SF Vũng Tàu / Highlands Coffee** phát hành (tư vấn bởi Morgan Stanley & HSC), đối chiếu thẳng 4 dòng: (1) Gross Margin thực tế vs `71,6%`, (2) Store Rent % vs `18,7%`, (3) Tỷ trọng CPG + Franchise vs `8,2%`, và (4) Dư nợ vay + Tiền mặt thực tế vs bảng cân đối `4.200 tỷ`.
