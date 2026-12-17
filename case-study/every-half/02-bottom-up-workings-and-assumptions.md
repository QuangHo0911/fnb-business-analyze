# 02. Sổ Tay Tính Toán Bottom-Up & Bảng Giả Định (4 Mảnh Ghép)

Tài liệu này trình bày toàn bộ phép tính ngược (Bottom-up), giải mã chứng từ thực tế và hệ thống giả định đứng sau các con số trong [01-monthly-financial-statements.md](./01-monthly-financial-statements.md).

---

## MẢNH GHÉP #1: DOANH THU THUẦN (NET SALES) — GIẢI MÃ HÓA ĐƠN THẬT & MENU

### 1.1. Bảng giải mã 5 chứng từ thật của Every Half `[T1: Fact]`

| # | Loại chứng từ | Chi nhánh | Thời gian | Mã / Số chứng từ | Giải mã sản lượng & Giá trị |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **HĐ GTGT MTT** *(M-Invoice)* | Ngô Văn Năm (`11A Lê Thánh Tôn, Q.1`) | `11/02/2025` *(Ngày 42/2025)* | Ký hiệu: `1C25MVN`<br>Số HĐ: **`10.049`**<br>MCCQT: `M1-25-LY0RV-00000044285` | • Chi nhánh: `10.049 / 42 ≈ 239 đơn/ngày` *(~250–260 ngày thường sau Tết)*<br>• Toàn chuỗi (10–12 quán): `44.285 / 42 ≈ 1.054 đơn/ngày`<br>• Đơn B2B: 5 ly = `333.333 đ` + VAT 8% = `360.000 đ` |
| **2** | **HĐ GTGT MTT** *(M-Invoice)* | Ngọc Hà (`Kiosk 01, 19 Ngọc Hà, HN`) | `30/01/2026` *(Ngày 30/2026)* | Ký hiệu: `1C26MAR`<br>Số HĐ: **`2.399`**<br>MCCQT: `M1-26-LY0RV-00000108665` | • Chi nhánh mới HN: `2.399 / 30 ≈ 80 đơn/ngày`<br>• Toàn chuỗi (~27 quán): `108.665 / 30 ≈ 3.622 đơn/ngày` (~134 đơn/quán/ngày)<br>• Đơn B2B: 8 ly − **Chiết khấu 10%** (`50.926 đ`) = `458.333 đ` + VAT 8% = `495.000 đ` |
| **3** | **Bill nhiệt POS** *(iPOS.vn)* | Ngô Văn Năm (`19A Ngô Văn Năm, Q.1`) | `20/09/2026` *(CN)* `20:14` | **`Số HĐ: 200245`**<br>Thanh toán: Momo QR | • Định dạng iPOS `DDxxxx`: `20` (ngày 20) + **`0245` (đơn thứ 245 trong ngày lúc 20:14)** → cả ngày ~`255–265 đơn`<br>• 2 ly (`Pumpkin Milk 60k` + `Oolong 50k`) = **`110.000 đ`** |
| **4** | **Bill nhiệt POS** *(iPOS.vn)* | SALA (`C1 Sarica/Sarina, Thủ Đức`) | `12/09/2026` *(T7)* `18:25` | **`Số HĐ: 120244`**<br>Mã HĐ: `#VUNP7` | • `12` (ngày 12) + **`0244` (đơn thứ 244 lúc 18:25, còn 3 tiếng tới 21:30)** → T7 ước `275–290 đơn`, TB tuần ~`220–250 đơn/ngày`<br>• `2× Oat Milk nóng` @ `45k` = **`90.000 đ`** |
| **5** | **Bill nhiệt POS** *(iPOS.vn)* | Hai Bà Trưng (Centec, Q.3) | Ngày `21` *(bị cắt dưới)* | **`Số HĐ: 210231`**<br>Ghi rõ `Powered by iPOS.vn` | • Sàn tối thiểu **`≥ 231 đơn/ngày`** tại cụm văn phòng Centec |

### 1.2. Cơ chế xác thực 3 chiều của Sản lượng toàn chuỗi
1. **Khớp 1-1 giữa POS và Hóa đơn Máy tính tiền (MTT):** Tại cùng chi nhánh Ngô Văn Năm, hóa đơn MTT `1C25MVN` (`239–260 đơn/ngày`) khớp sát bill nhiệt POS `200245` (`245+ đơn/ngày`), chứng minh hệ thống iPOS tích hợp M-Invoice xuất hóa đơn cho từng giao dịch bán lẻ.
2. **Khớp tăng trưởng YoY với công bố Series A:** Bộ đếm 11 chữ số tự tăng trên `MCCQT` của mã người nộp thuế `LY0RV` (CTCP Every Half Bean) tăng từ **`1.054 đơn/ngày`** (2/2025) → **`3.622 đơn/ngày`** (1/2026) = **gấp `3,44 lần` YoY**, khớp chính xác với tuyên bố *"doanh thu tăng hơn 3 lần YoY"* của DSG Consumer Partners & Openspace (7/2026).
3. **Ngoại suy lên 47 cửa hàng cuối 2026:**
   - Công thức quy đổi: `Net Sales / quán / tháng = (Đơn / ngày hoạt động) × (Số ngày hoạt động / tháng) × (Gross AOV / 1,08) × (1 − 4% chiết khấu)`.
   - Bình quân gia quyền 47 cửa hàng = **`425,5 triệu/quán/tháng`** → **`20,00 tỷ/tháng`** bán lẻ.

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
  - Sữa tươi thanh trùng **Meiji 946ml**: sỉ `50.000–55.000 đ/hộp` ≈ **`53–56 đ/ml`** (`~9.700 đ / 180ml`), hạn 7–14 ngày.
  - Sữa yến mạch **Oatside Barista 1L**: sỉ chuỗi (≥5 thùng) `33.500–35.000 đ/hộp` ≈ **`34–35 đ/ml`** (`~6.200 đ / 180ml`), hạn 12 tháng.
  - → Miễn phí đổi sang Oat Milk giúp Every Half **giảm `~3.500 đ/ly` COGS** và cắt hao hụt sữa hết hạn!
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
- **Tổng CapEx & Khấu hao toàn hệ thống (47 quán + 2 xưởng rang + HQ):**
  - Tổng CapEx 47 quán (theo cơ cấu 5 variants ở Phần 2 File 01):
    `10×0,80 + 4×1,95 + 10×1,20 + 11×1,53 + 12×0,66` = `8,00 + 7,80 + 12,00 + 16,83 + 7,92` = **`52,55 tỷ`** *(nếu tính thêm chi phí cải tạo lại quán cũ, biển hiệu, thiết bị dự phòng & quán flagship Thảo Điền quy mô lớn: nguyên giá TSCĐ 47 quán ~`65–70 tỷ`)*; Khấu hao cửa hàng = **`1,15 tỷ/tháng`**.
  - Tổng CapEx 2 xưởng rang + hệ thống văn phòng/IT/R&D: **`~30 tỷ`**; Khấu hao = **`0,20 tỷ/tháng`**.
  - **Tổng nguyên giá TSCĐ hữu hình hợp nhất:** **`~100 tỷ VNĐ`** (`~3,9 triệu USD`) — khấu hao lũy kế ước `~20 tỷ` → Net PP&E **`~80 tỷ`**.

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
- **Nhu cầu tiêu thụ 47 cửa hàng:** `~6.700 đơn/ngày` × `1,3 ly cà phê/đơn` × `20g hạt rang/ly` ≈ `174 kg rang/ngày` ≈ **`63,5 tấn hạt rang/năm`** ÷ `0,83` ≈ **`~76,5 tấn hạt nhân xanh/năm`**.
- **Cộng nhu cầu B2B & CPG:** `~10–18 tấn nhân xanh/năm` → **Tổng nhu cầu ~`85–95 tấn nhân xanh/năm`**.
- **Nguồn cung:** `18 ha` vùng trồng hợp tác trực tiếp (2026) cho ra ~`30–45 tấn/năm`; phần còn lại thu mua *Direct Trade* từ nông hộ Đắk Lắk/Lâm Đồng/Điện Biên.
- **Tác động lên Balance Sheet:** Mua gom mùa vụ (tháng 11 – tháng 2) cho ~6–9 tháng sản xuất (~`65–75 tấn` × `~130tr/tấn`) khóa **`~8,5 – 10 tỷ VNĐ`** vào **Tồn kho Hạt nhân xanh** (`~65%` tổng tồn kho `14 tỷ`).
