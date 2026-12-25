# 02. Sổ Tay Tính Toán Bottom-Up & Bảng Giả Định (4 Mảnh Ghép)

Tài liệu này trình bày toàn bộ phép tính ngược (Bottom-up), giải mã chứng từ thực tế và hệ thống giả định đứng sau các con số trong [01-monthly-financial-statements.md](./01-monthly-financial-statements.md).

---

## MẢNH GHÉP #1: DOANH THU THUẦN (NET SALES) — GIẢI MÃ HÓA ĐƠN THẬT & MENU

### 1.1. Bảng giải mã 5 chứng từ thật của Every Half `[T1: Fact]`

| # | Loại chứng từ | Chi nhánh | Thời gian | Mã / Số chứng từ | Giải mã sản lượng & Giá trị |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **HĐ GTGT MTT** *(M-Invoice)* | Ngô Văn Năm (`11A Lê Thánh Tôn, Q.1`) | `11/02/2025` *(Ngày 42/2025)* | Ký hiệu: `1C25MVN`<br>Số HĐ: **`10.049`**<br>MCCQT: `M1-25-LY0RV-00000044285` | • Chi nhánh: `10.049 / 42 ≈ 239 đơn/ngày` *(~250–260 ngày thường sau Tết)*<br>• Toàn chuỗi (10–12 quán): `44.285 / 42 ≈ 1.054 đơn/ngày`<br>• Đơn B2B: 5 ly = `333.333 đ` + VAT 8% = `360.000 đ` |
| **2** | **HĐ GTGT MTT** *(M-Invoice)* | Ngọc Hà (`Kiosk 01, 19 Ngọc Hà, HN`) | `30/01/2026` *(Ngày 30/2026)* | Ký hiệu: `1C26MAR`<br>Số HĐ: **`2.399`**<br>MCCQT: `M1-26-LY0RV-00000108665` | • Chi nhánh mới HN: `2.399 / 30 ≈ 80 đơn/ngày`<br>• Toàn chuỗi (~27 quán): `108.665 / 30 ≈ 3.622 đơn/ngày` (~134 đơn/quán/ngày)<br>• Đơn B2B: 8 ly − **Chiết khấu 10%** (`50.926 đ`) = `458.333 đ` + VAT 8% = `495.000 đ` |
| **3** | **Bill nhiệt POS** *(iPOS.vn)* | Ngô Văn Năm (`19A Ngô Văn Năm, Q.1`) | **`20/09/2026` *(CN)* `20:14`** | **`Số HĐ: 200245`**<br>Thanh toán: Momo QR | • Định dạng iPOS `DDxxxx`: `20` (ngày 20) + **`0245` (đơn thứ 245 lúc 20:14)** → cả ngày ~`255–265 đơn`<br>• 2 ly = **`110.000 đ`** *(đã đồng bộ ngày/thứ với `stage2-demand.json`)* |
| **4** | **Bill nhiệt POS** *(iPOS.vn)* | SALA (`C1 Sarica/Sarina, Thủ Đức`) | **`12/09/2026` *(T7)* `18:25`** | **`Số HĐ: 120244`**<br>Mã HĐ: `#VUNP7` | • `12` (ngày 12) + **`0244` (đơn thứ 244 lúc 18:25)** → T7 ước `275–290 đơn`<br>• `2× Oat Milk nóng` = **`90.000 đ`** *(đã đồng bộ ngày/thứ với `stage2-demand.json`)* |
| **5** | **Bill nhiệt POS** *(iPOS.vn)* | Hai Bà Trưng (Centec, Q.3) | Ngày `21` *(tháng/năm bị cắt dưới)* | **`Số HĐ: 210231`**<br>`Powered by iPOS.vn` | • Sàn tối thiểu **`≥ 231 đơn/ngày`** tại cụm Centec *(đã bổ sung `R5 [T2]` vào `stage2-demand.json`)* |

### 1.2. Cơ chế xác thực & Giới hạn dữ liệu (đã gỡ tuyên bố `3,44× YoY`)
1. **Khớp 1-1 cục bộ giữa POS và Hóa đơn MTT:** Tại Ngô Văn Năm, hóa đơn MTT `1C25MVN` (`239–260 đơn/ngày`) tương đồng với bill nhiệt POS `200245` (`245+ đơn/ngày`).
2. **Giới hạn so sánh YoY qua `MCCQT LY0RV` (`[T3]` — đã gỡ khỏi tiêu đề/luận điểm chính):** Trước đây bài viết so `01/01–11/02/2025` (**ôm trọn dịp Tết Ất Tỵ**, mùng 1 là `29/01/2025`) với `01/01–30/01/2026` (**hoàn toàn trước Tết Bính Ngọ**, mùng 1 là `17/02/2026`), và giả định 11 số cuối `MCCQT` theo TT 78/2021 chỉ đếm đơn bán lẻ và reset từ 1. **Hai yếu tố này làm méo mó phép so sánh YoY** nên không được dùng làm bằng chứng tăng trưởng độc lập.
3. **Ngoại suy lên 47 cửa hàng cuối 2026 (run-rate quán trưởng thành):** `Net Sales / quán / tháng = (Đơn / ngày) × (Số ngày) × (Gross AOV / 1,08) × (1 − 4% CK)` → bình quân **`425,5 triệu/quán/tháng` (`20,00 tỷ/tháng`)**. *(Với **20 quán mới mở 2026**, xem Maturity Bridge tại File 01.)*

### 1.3. Biến động bảng giá Menu 2025 → Cuối 2026 `[T1: Fact]`

Every Half **đồng giá cốt lõi trên toàn hệ thống** (không phân cấp giá theo Office Lobby hay Shophouse), nhưng đã thực hiện đợt điều chỉnh tăng giá `5k–10k/ly` (~8%–15%) vào nửa cuối 2026 trong khi **giữ nguyên mỏ neo `50.000 đ`** cho Cà phê đen/sữa:

| Nhóm món | Giá đầu–giữa 2026 *(Menu chụp tại quán)* | Giá cuối 2026 *(App / Menu mới)* | Mức tăng | Giá thuần Net *(sau VAT 8% & 4% CK)* |
| :--- | :---: | :---: | :---: | :---: |
| Cà phê đen / Cà phê sữa (Fine Robusta) | `50.000 đ` | **`50.000 đ`** | `0%` *(Mỏ neo)* | `44.444 đ` |
| Bạc xỉu / Espresso / Americano | `50k – 55k` | **`60.000 đ`** | `+9% đến +20%` | `53.333 đ` |
| Latte / Cappuccino / Cara-Melting | `60k – 65k` | **`70.000 đ`** | `+8% đến +17%` | `62.222 đ` |
| Matcha / Houjicha / Genmaicha Latte | `70k – 75k` | **`80.000 đ`** | `+7% đến +14%` | `71.111 đ` |
| Cold Brew sáng tạo / Nước ép / Melon Matcha | `55k – 75k` | **`60k – 85k`** | `+9% đến +15%` | `53.333 – 75.556 đ` |
| Bánh ngọt *(Croissant, Suisse, Cruffin...)* | `55.000 đ` *(quầy)* | **`55k – 70k`** *(app)* | App +10%–15% | `48.889 đ` *(quầy)* |

---

## MẢNH GHÉP #2: GIÁ VỐN HÀNG BÁN (COGS) & ĐỊNH LƯỢNG NGUYÊN LIỆU

### 2.1. Chi phí đầu vào nguyên liệu sỉ tại TP.HCM 2025–2026 `[T2: Proxy]`
- **Hạt Fine Robusta (Direct Trade — Đắk Lắk / Cầu Đất):** Nhân xanh `90k–130k/kg` ÷ `(1 − 17% hao hụt rang)` + `30k/kg` phí rang & logistics nội bộ = **`150k–185k/kg`** hạt rang tới quán (**`~3.300 đ / 20g`**).
- **Hạt Specialty Arabica (Cầu Đất / Điện Biên):** Nhân xanh `130k–190k/kg` → **`200k–260k/kg`** hạt rang tới quán (**`~4.300 đ / 19g`**).
  - *So sánh đối thủ:* Quán độc lập mua hạt rang sẵn `450k–650k/kg` tốn `9.000–13.000 đ/ly` → Every Half tiết kiệm **`5.000–8.000 đ/ly`**.
- **Nghịch lý Sữa (Meiji vs. Oatside):**
  - Sữa tươi thanh trùng **Meiji 946ml**: sỉ `50.000–55.000 đ/hộp` ≈ **`53–56 đ/ml`** (`~9.700 đ / 180ml`).
  - Sữa yến mạch **Oatside Barista 1L**: sỉ chuỗi (≥5 thùng) `33.500–35.000 đ/hộp` ≈ **`34–35 đ/ml`** (`~6.200 đ / 180ml`).
  - → Miễn phí đổi sang Oat Milk giúp Every Half **giảm trực tiếp `~3.500 đ/ly` COGS**.
- **Bột Matcha Nhật (Uji/Culinary chuẩn):** `500k–1,2tr/kg` (chọn mức `~1,0–1,1tr/kg` → `5.000–5.500 đ / 5g`).
- **Bánh ngọt (Pastries):** Nhập sỉ artisan / bake-off `18k–24k/cái`, cộng hao hụt hủy cuối ngày `10%–12%` → **`~22.500 đ/cái`**.
- **Bao bì + Đá + Nước RO:** Bình quân mang đi & uống tại quán **`~3.200 đ/ly`** (túi bánh `1.500 đ`).

### 2.2. Tính COGS Lý thuyết vs. COGS Thực tế `[T2 + T3]`

| Nhóm món | Net Sales | COGS/món | COGS % | Tỷ trọng DT `[T3]` | Đóng góp COGS % |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Cà phê đen / sữa (Fine Robusta) | `44.444 đ` | `8.800 đ` | `19,8%` | `18%` | `3,56%` |
| Americano / Espresso / Nitro CB | `53.333 đ` | `9.500 đ` | `17,8%` | `14%` | `2,49%` |
| Latte / Cappuccino / Cara-Melting | `62.222 đ` | `15.500 đ` | `24,9%` | `26%` | `6,48%` |
| Matcha / Houjicha / Oolong Latte | `71.111 đ` | `17.500 đ` | `24,6%` | `18%` | `4,43%` |
| Cold Brew Trái cây / Nước ép | `71.111 đ` | `22.000 đ` | `30,9%` | `12%` | `3,71%` |
| Bánh ngọt (Pastries) | `48.889 đ` | `24.000 đ` | `49,1%` | `12%` | `5,89%` |
| **COGS Lý thuyết (Theoretical)** | — | — | — | **`100%`** | **`26,56%`** |
| **+ Hao hụt vận hành (Waste / Calibration)** | *Xả cối đầu ca, sữa Meiji hết hạn, hủy món, đồ uống ca NV* | — | — | — | **`+3,94%`** |
| **COGS Thực tế (Actual COGS — Bán lẻ)** | — | — | — | — | **`30,50%`** |

---

## MẢNH GHÉP #3: MẶT BẰNG (RENT), NHÂN SỰ (LABOR) & CAPEX / KHẤU HAO

### 3.1. Cơ sở tính Tiền thuê mặt bằng (Occupancy = Thuê + CAM) `[T2: Proxy]`
- **Office Lobby (`mPlaza` 39 Lê Duẩn, `The Hallmark` 15 Trần Bạch Đằng):** Khối đế bán lẻ hạng A chào `60–90 USD/m²/tháng`. Quầy Express/Lite diện tích **`30–40 m²`**, thương lượng chuỗi quanh `~68–75 USD/m²` (gồm CAM) → **`50–65 triệu/tháng`** (mô hình chọn `55,5 triệu` = `15,0%` DT `370tr`).
- **Shophouse Hạng A (`Sarina/Sarica Sala`, `Vinhomes CP Park 4`):** Nguyên căn 2 tầng `160–220 m²` giá thị trường `95–150 triệu/tháng` → mô hình chọn **`112 triệu/tháng`** (gồm CAM) = `16,0%` DT `700tr`.
- **Shophouse Tiêu chuẩn (`Midtown`, `Celadon`, `Times City`...):** Căn nhỏ hơn `90–130 m²`, giá thuê **`60–75 triệu/tháng`** (`65,6 triệu` = `16,0%` DT `410tr`).
- **Hospitality / Kiosk (`M Village`, `Somerset`, `Ngọc Hà`):** Cộng sinh hạ tầng hoặc diện tích nhỏ `25–50 m²` → **`30–45 triệu/tháng`** (`35,0 triệu` = `13,9%` DT `251,7tr`).

### 3.2. Cơ sở tính Total Loaded Labor `[T1 + T2]`
Tuân thủ quy tắc kế toán F&B trong [fnb-monthly-pnl-structure.md](../../knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md):
- **Hệ số Loaded cho Full-time (`× 1,30`):** Lương gross + BHXH/BHYT/BHTN doanh nghiệp đóng (`21,5%`) + Trích trước lương tháng 13 (`8,33%`).
- **Đơn giá thực tế Every Half `[T1]`:**
  - Barista Full-time: `8,5 triệu` gross × `1,30` = **`~11,0 triệu/tháng`**.
  - Shift Supervisor: `10,8 triệu` gross × `1,30` = **`~14,0 triệu/tháng`**.
  - Store Manager: `14–15,5 triệu` gross × `1,30` = **`~18–20 triệu/tháng`**.
  - Part-time: **`~30.000 đ/giờ`** (gồm phụ cấp).
- **Chênh lệch ca giữa 2 Variant:**
  - *Office Lobby (`07:00–18:00`, cắt ca tối, Hallmark nghỉ CN):* 1 SM (`18tr`) + 3 FT (`33tr`) + ~350 giờ PT (`10,4tr`) = **`61,4 triệu/tháng` (`16,6%` DT)**.
  - *Shophouse Hạng A (`07:00–21:30`, 7 ngày/tuần, 2 tầng):* 1 SM (`20tr`) + 2 Sup (`28tr`) + 5 FT (`55tr`) + ~790 giờ PT (`23,7tr`) = **`126,7 triệu/tháng` (`18,1%` DT)**.

### 3.3. Thiết bị thật & CapEx / Khấu hao `[T1 + T2]`
- **Thiết bị đã xác minh Every Half sử dụng `[T1]`:**
  - *Xưởng rang:* **Loring S15** (`~2,5–3,3 tỷ`), **Giesen W6A** (`~1,0–1,3 tỷ`), **Giesen W1A** (`~350–450tr`).
  - *Quầy Bar:* **La Marzocco** (*Strada MP* / *Linea PB*), **Modbar Espresso System**, máy xay **Mahlkönig E80 Supreme / Ditting**.
- **Tổng CapEx & Khấu hao toàn hệ thống (47 quán + 2 xưởng rang + HQ — đã đồng bộ `PP&E` & `D&A`):**
  - Tổng CapEx 47 quán (cơ cấu 5 variants ở File 01):
    `10×0,80 + 4×1,95 + 10×1,20 + 11×1,53 + 12×0,66` = **`52,55 tỷ`**; Khấu hao cửa hàng (`6a`) = **`1,15 tỷ/tháng`** *(tuổi thọ ~`45,7 tháng`)*.
  - PP&E 2 xưởng rang & HQ chịu khấu hao: máy rang xác minh (**`Loring S15` ~2,9B + `Giesen W6A` ~1,15B + `Giesen W1A` ~0,40B = `~4,45 tỷ`**) + xây dựng/phụ trợ/bar mẫu/IT hữu hình **`~18,55 tỷ`** = **`23,0 tỷ`**, khấu hao **`72 tháng`** → **`6b = 0,32 tỷ/tháng`** *(đã sửa từ `0,20 tỷ/tháng` = 150 tháng)*.
  - **Tổng nguyên giá TSCĐ hữu hình (`PP&E`):** **`75,55 tỷ VNĐ`** − KH lũy kế `15,55 tỷ` = **Net PP&E `60,0 tỷ`**. Phần chi đầu tư cải tạo quán cũ, hạ tầng vùng trồng `18→50 ha`, R&D và ERP (**`35,0 tỷ`**) được phân loại minh bạch vào **Trả trước dài hạn** trên `B01-DN` (Tổng tài sản vẫn cân đối `285,0 tỷ`).
- **Luật lao động VN từ `01/07/2025` (`Q1-A`):** FT áp **`1,32×`** (`21,5% BHXH + 2% KPCĐ` Luật `50/2024/QH15` + `8,33% T13`) + giả định thận trọng **`50%` giờ part-time** đóng `23,5% BHXH/KPCĐ` (Luật `41/2024/QH15`, `[T3]`) → tổng quỹ lương 47 quán = **`3,80 tỷ/tháng`** (`19,0%` DT bán lẻ; `baseGross = 2,98 tỷ/tháng`, blended **`1,275×`**). *Lưu ý phí sàn app giao hàng được tính trên **doanh thu Gross có VAT**, không tính trên Net.*

---

## MẢNH GHÉP #4: CHI PHÍ VĂN PHÒNG TỔNG (G&A), B2B/CPG & VỐN LƯU ĐỘNG

### 4.1. Chi tiết G&A / HQ (`2,25 tỷ/tháng`)
- **Nhân sự HQ (~45 người, dựa trên các vị trí tuyển dụng thật tại `everyhalf.vn`, CareerViet, TopCV):**
  - C-level & Heads (4–5 người): `320tr`
  - Operations & Expansion/Project Supervisor (8–10 người): `280tr`
  - Finance & Accounting — gồm Kế toán TSCĐ, Kế toán Chi phí/AP, KTTH (6–8 người): `180tr`
  - Marketing, FMCG Brand & E-commerce (6–8 người): `210tr`
  - HR & L&D F&B Training (5–6 người): `150tr`
  - Supply Chain, Demand Planning & R&D (8–10 người): `210tr`
  - IT / ERP / B2B Sales (4–5 người): `100tr`
  - → Tổng quỹ lương HQ Loaded: **`1,45 tỷ/tháng`**.
- **Chi phí HQ phi nhân sự (`0,80 tỷ/tháng`):**
  - Văn phòng HQ (`232/15 Võ Thị Sáu` + không gian mở rộng): `150tr`
  - Marketing thương hiệu & đẩy CPG/TMĐT: `400tr`
  - Phần mềm: **iPOS FABi** (`~250k/quán/tháng` × 47 ≈ `12tr`) + **M-Invoice** (~`200k` HĐ/tháng × `~250đ` ≈ `50tr`) + ERP/CRM/App (`~58tr`) = `120tr`
  - Kiểm toán tài chính (VC-backed), pháp lý, công tác vùng trồng & chi nhánh: `130tr`.

### 4.2. Cân đối Nhu cầu Hạt Nhân Xanh & Tồn kho Mùa vụ (`18 ha` thực tế → `50 ha` mục tiêu)
- **Nhu cầu tiêu thụ 47 cửa hàng (khớp Sales Mix cà phê `58%`):** `~7.087 ly cà phê/ngày` *(đã sửa từ `8.710 ly/ngày` bị lệch `+22,9%`)* × `20g hạt rang/ly` ≈ `141,7 kg rang/ngày` ≈ **`51,7 tấn hạt rang/năm`** ÷ `0,83` ≈ **`~62,3 tấn hạt nhân xanh/năm`**.
- **Cộng nhu cầu B2B & CPG (`24 tỷ/năm` `[T3: Assumption]`):** Tại mức giá bán sỉ/MT/TMĐT thuần thực tế **`450.000–650.000 đ/kg` rang** (sau VAT 8% và chiết khấu kênh), doanh thu `24 tỷ/năm` tương ứng **`~37–53 tấn hạt rang/năm`** ÷ `0,83` ≈ **`~45–64 tấn hạt nhân xanh/năm`** *(đã sửa từ mức `10–18 tấn` cũ gây nghịch lý giá `1,61–2,89 tr/kg`)*.
- **Tổng nhu cầu hạt nhân xanh:** **`~107–126 tấn nhân xanh/năm`**. Nguồn cung `18 ha` hợp tác trực tiếp (2026) đáp ứng ~`30–45 tấn/năm`; phần còn lại thu mua *Direct Trade* từ nông hộ Đắk Lắk/Lâm Đồng/Điện Biên.
- **Tác động lên Balance Sheet:** Mua gom mùa vụ (tháng 11 – tháng 2) khóa **`~8,5 – 10 tỷ VNĐ`** vào **Tồn kho Hạt nhân xanh** (`~65%` tổng tồn kho `14 tỷ`).
