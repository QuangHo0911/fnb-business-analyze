# Giải trình Tính toán Bottom-Up & 4 Đòn bẩy Thành công Ẩn: Highlands Coffee (Stage 3)

* **Dự án:** `highlands-coffee` | **Tài liệu bổ trợ cho:** [01-monthly-financial-statements.md](./01-monthly-financial-statements.md)
* **Hệ số tải nhân sự bắt buộc (`HG-04` + Luật VN `01/07/2025`):** **`1,32×`** trên lương Gross Full-time *(21,5% BHXH/BHYT/BHTN + **`2%` Kinh phí công đoàn theo Luật Công đoàn 50/2024/QH15** + 8,33% trích trước lương tháng 13)*, cộng giả định thận trọng **`50%` giờ part-time** chạm ngưỡng đóng BHXH/KPCĐ `23,5%` *(Luật BHXH 41/2024/QH15, gắn `[T3]`)*. Hệ số tải bình quân gia quyền thực tế (`|4a| / 62,455 tỷ`) = **`1,275×`**.

---

## 1. Bóc tách Giá vốn theo Công thức SKU (SKU-Level COGS — `[T2: Proxy]`)

### 1.1. Đầu vào giá sỉ Việt Nam 2025–2026 & Lợi thế Nhà máy Cái Mép
* **Cà phê nhân xô Robusta Tây Nguyên (cuối 2026):** `70.000 – 71.500 VND/kg` `[T1/T2]`. Sau hao hụt rang (~18%), khấu hao & vận hành dây chuyền tự động **PROBAT Đức** tại Nhà máy Cái Mép (`10.000 tấn/năm` GĐ1), giá thành chuyển giao nội bộ cốt cà phê Phin (phối trộn chủ đạo Robusta + tỷ lệ Arabica chọn lọc) ước tính **~120.000 – 125.000 VND/kg** *(thấp hơn 70–75% so với giá hạt Specialty Arabica ~450–650k/kg)*.
* **Sữa đặc có đường (Ngôi Sao Phương Nam — hộp 1,284 kg):** Giá sỉ đại lý ~750–900k/thùng 12 hộp (`~68.000đ/hộp` sau chiết khấu chuỗi lớn) → **~53 VND/gram** `[T2: Proxy]`.
* **Trà Ô Long thương mại (nguyên liệu pha cốt):** Hợp đồng trực tiếp vùng trà ~200.000–240.000 VND/kg → **~1.100 VND cho 5g trà/ly** `[T2: Proxy]`.
* **Bao bì in hàng trăm triệu chiếc (ly nhựa PP/PET, nắp cầu, ống hút, túi):** Lợi thế đặt hàng quy mô >100 triệu ly/năm giúp kéo giá bộ ly/nắp/ống hút xuống **~1.150 – 1.500 VND/ly** `[T2: Proxy]`.

### 1.2. Bảng định mức COGS lý thuyết theo 5 nhóm SKU cốt lõi

| Nhóm SKU (Tỷ trọng Sales Mix) | Món đại diện (Size) | Gross Menu | **Net Realization** *(sau VAT 8% & Disc 6%)* | Chi phí Nguyên liệu + Bao bì (VND) | **Theoretical COGS %** | **Biên gộp lý thuyết** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Cà phê Phin (`23%`)** | Phin Sữa Đá (S / M blend) | 34.000đ | 29.593đ | 6.250đ *(18–22g cà phê + 38g sữa đặc + ly)* | **21,1%** | **78,9%** |
| **PhinDi (`12%`)** | PhinDi Hạnh Nhân (M) | 49.000đ | 42.648đ | 10.000đ *(cà phê + kem sữa + thạch + syrup + ly)* | **23,4%** | **76,6%** |
| **Trà hiện đại (`33%`)** | **Trà Sen Vàng (M)** | 55.000đ | 47.870đ | **9.350đ** *(Ô Long 1,1k + sen/củ năng 3,2k + foam 2,8k + syrup/ly 2,25k)* | **19,5%** | **80,5%** |
| **Đá xay Freeze (`20%`)** | Freeze Trà Xanh (M) | 65.000đ | 56.574đ | 14.300đ *(matcha + frappe + thạch + whip + ly)* | **25,3%** | **74,7%** |
| **Đồ ăn kèm (`12%`)** | Bánh Mì Que (19k) / Bánh ngọt (32k) | 24.500đ | 21.324đ | 9.060đ *(mua sỉ / bếp trung tâm)* | **42,5%** | **57,5%** |
| **TỔNG HỢP LÝ THUYẾT (`100%`)** | **Giỏ hàng bình quân bán lẻ** | — | — | — | **24,2%** | **75,8%** |
| *+ Hao hụt, thử vị & logistics lạnh* | *Waste, Calibration & Cold-Chain* | — | — | *Hạ thấp nhờ pha mẻ lớn (batch Phin) & định lượng chuẩn* | **+2,8%** | — |
| **ACTUAL RETAIL COGS (`2a`)** | **Áp dụng cho 983 quán tự vận hành** | — | — | `V1: 27,0% · V2: 26,2% · V3: 27,8% · V4: 27,3%` | **27,0%** | **73,0%** |

---

## 2. Bóc tách Nhân sự Cửa hàng (Total Loaded Labor — `FT 1,32×` + `50% PT BHXH/KPCĐ`)

### Khung lương tuyển dụng thực tế Highlands Coffee 2025–2026 (`[T1/T2]`)
* **Part-time sinh viên (Phục vụ / Barista / Thu ngân):** `25.000 – 28.000 VND/giờ` (bình quân **26.500 VND/giờ** ≈ `18,29 tr/quán/tháng` gross). Áp dụng **Luật BHXH `41/2024/QH15` và Luật Công đoàn `50/2024/QH15` (hiệu lực 01/07/2025)**, giả định thận trọng **`50%` giờ part-time** có HĐ ≥ 1 tháng đạt mức lương nền đóng `23,5%` BHXH/KPCĐ (`+2,15 tr/quán`) → tổng chi phí PT gồm phụ cấp lễ/thưởng giờ = **`21,29 tr/quán/tháng`** *(chiếm ~`42,4%` tổng giờ làm — 690 / 1.626 giờ — và `~26,3%` chi phí lương, không phải 65–70% tổng giờ; nếu 100% PT đóng BHXH thì thêm `+2,15 tr/quán`)*.
* **Full-time Barista / Cashier:** `7,5 triệu VND` Gross × **`1,32×`** *(21,5% BHXH + 2% KPCĐ + 8,33% T13)* = **`9,90 triệu VND/người/tháng`**.
* **Trưởng ca (Shift Leader):** `10,0 triệu` Gross × **`1,32×`** = **`13,20 triệu/người/tháng`**.
* **Cửa hàng trưởng (Store Manager):** `14,0 triệu` Gross (+ thưởng KPI) × **`1,32×`** = **`18,48 triệu/người/tháng`**.

### Dự toán Quỹ lương 1 cửa hàng bình quân (472,45 tr Net Sales/tháng — mô hình 2,5 ca linh hoạt)
* **1 Cửa hàng trưởng (FT):** `18,48 triệu`
* **2 Trưởng ca (FT):** `2 × 13,20 = 26,40 triệu`
* **1,5 Nhân sự Barista/Thu ngân nòng cốt (FT):** `1,5 × 9,90 = 14,85 triệu`
* **Nhân sự Part-time xoay ca (~690 giờ/tháng ≈ 42,4% tổng giờ làm):** `21,29 triệu`
* **Tổng Base Gross / quán:** `63,54 triệu` (`62,455 tỷ/tháng` trên 983 quán)
* **Tổng Total Loaded Labor / quán bình quân:** **`81,02 triệu VND/tháng` = `17,1%` Retail Net Sales** (**`79,64 tỷ/tháng`** trên 983 quán; hệ số blended **`1,275×`**)!

---

## 3. Bóc tách Tiền thuê, CapEx, Khấu hao & Chi phí Trụ sở (HQ G&A)

### 3.1. Tiền thuê mặt bằng & CAM (`4b`)
* **`V1` Mặt phố / Góc ngã tư (`410` quán):** 150–250 m², bình quân toàn quốc (gồm cả lõi trung tâm 200–350 tr lẫn quận ven/tỉnh 50–80 tr) = **`95,0 triệu/tháng` (`19,1%` Net Sales)**.
* **`V2` TTTM Vincom / Aeon / Lotte (`245` quán):** 100–180 m², cơ chế *fixed rent + CAM + % doanh thu* = **`110,0 triệu/tháng` (`20,8%` Net Sales)**.
* **`V3` Chân đế Văn phòng & Khu đô thị (`230` quán):** Giá thuê/m² mềm hơn ngã tư rõ rệt = **`64,0 triệu/tháng` (`16,3%` Net Sales)**.
* **`V4` Flagship Di sản & Kiosk PVOil / Drive-Thru (`98` quán):** Bình quân gia quyền giữa ~25 Flagship lớn (160–220 tr) và ~73 Kiosk trạm xăng/Bệnh viện/Drive-Thru gọn nhẹ (20–40 tr) = **`65,0 triệu/tháng` (`15,6%` Net Sales)**.

### 3.2. CapEx Mở mới & "Lá chắn Khấu hao Hết hạn" (Mature Fleet Depreciation Shield)
* **CapEx mở mới 1 quán chuẩn (`[T2: Proxy]`):**
  * `V1` (150–250 m²): **3,80 tỷ** (thi công nội ngoại thất 2,3 tỷ + máy móc/POS/lạnh 1,5 tỷ).
  * `V2` (TTTM 100–180 m²): **3,40 tỷ** · `V3` (Chân đế): **2,50 tỷ** · `V4` (blended Flagship & Kiosk): **2,65 tỷ**.
  * Bình quân gia quyền: **3,28 tỷ VND/quán** (hoàn vốn giản đơn `CapEx / Store EBITDA` = **26,5 tháng** trên `123,62 tr/tháng`; **hoàn vốn tiền mặt đầy đủ** sau tiền cọc `315 tr`, thuế TNDN `20%`, maintenance CapEx và HQ G&A khoảng **`~38 – 48 tháng`** `[T3]`).
* **Tại sao Khấu hao kế toán thực tế (`36,0 tr/quán/tháng`) thấp hơn `3.281 / 60 = 54,7 tr`?**
  * Highlands là chuỗi **27 năm tuổi**: gần **~40% trong 983 quán tự vận hành** (mở trước năm 2021) đã **khấu hao hết phần fit-out ban đầu**, chỉ còn trích khấu hao cho đợt cải tạo định kỳ (*refurbishment*) và thay mới máy móc (~12–15 tr/tháng). Trong khi đó ~60% quán mới mở giai đoạn 2022–2026 đang trích khấu hao đủ (~50–55 tr/tháng). Bình quân toàn danh mục 983 quán đạt **36,0 triệu/quán/tháng (`35,38 tỷ/tháng`)** — đây là lợi thế cấu trúc cực lớn của chuỗi lâu năm mà các chuỗi non trẻ không có!

### 3.3. Chi phí Trụ sở HQ & Quản lý chung (`7`: `-27,50 tỷ/tháng = 5,4%` Tổng DT)
* Quỹ lương Loaded Labor cho **~480 nhân sự Back-office & Quản lý vùng** (Tầng 72 Landmark 81 + văn phòng Hà Nội/Đà Nẵng: Vận hành vùng, Phát triển mặt bằng, Chuỗi cung ứng, R&D, Tài chính–Kế toán, IT/ERP, Nhân sự, Pháp chế IPO): **~16,5 tỷ/tháng**.
* Marketing thương hiệu toàn quốc, tài trợ nền tảng & loyalty HighlandsĐI: **~5,5 tỷ/tháng**.
* Tiền thuê văn phòng HQ, bản quyền Microsoft Dynamics 365 / R-Keeper / Bkav eHoadon, kiểm toán quốc tế Big 4 chuẩn bị IPO Q1/2027: **~5,5 tỷ/tháng**.

---

## 4. Bốn Đòn bẩy Kinh tế Ẩn / Ngược Trực giác Giải mã Thành công Highlands (`MG-04`)

1. **Đòn bẩy #1 — "Phễu 29k bán hình ảnh, Trà Sen Vàng 80,5% GM mới là máy in tiền":**
   * Trực giác phổ thông nghĩ Highlands lãi đậm nhờ bán Phin Sữa Đá 29k. Thực tế, giữ chết Phin Size S ở 29k suốt nhiều năm là chiến lược *khóa tâm lý dưới 30k* để kéo khách bước chân vào quán; biên lợi nhuận vượt trội (`73,0%` Retail GM, cao hơn Starbucks `69,1%`) đến từ việc **Trà Sen Vàng (COGS chỉ ~19,5%)** chiếm tới ~1/3 sản lượng và bước nhảy giá gắt từ **Size S → Size M (+34,5%)**.
2. **Đòn bẩy #2 — "Chiếc thẻ rung tự phục vụ trả tiền thuê cho các góc ngã tư đắt nhất Việt Nam":**
   * Nhiều đối thủ chết vì tiền thuê mặt bằng góc phố 18%–22% doanh thu. Highlands cũng trả **18,7% doanh thu cho mặt bằng**, nhưng **thắng nhờ cắt đứt chi phí phục vụ bàn**: thẻ rung tự phục vụ (buzzer) kết hợp ca part-time linh hoạt (**`42,4%` tổng giờ làm**, không phải 65–70%) nén **Loaded Labor xuống `17,1%`** (kể cả sau khi tính `2% KPCĐ` và `50%` PT BHXH từ `01/07/2025`), giữ **Prime Cost toàn chuỗi ở mức `44,1%`**.
3. **Đòn bẩy #3 — "Độ tuổi cửa hàng tạo dòng tiền tự tài trợ tăng trưởng (Positive FCF +32,6 tỷ/tháng)":**
   * Khi đối thủ phải đốt vốn cổ đông hoặc bán nhượng quyền đại trà để mở quán, ~40% cửa hàng trưởng thành hết khấu hao cùng **vốn lưu động âm (Negative Working Capital)** tạo ra **`97,6 tỷ` OCF mỗi tháng**. Con số này đủ tự mở mới **~14 quán/tháng (~50,4 tỷ)** mà vẫn dư ròng **`+32,6 tỷ VND/tháng` (~391,2 tỷ/năm)** *(chưa trừ `CFF` trả nợ gốc & cổ tức)*!
4. **Đòn bẩy #4 — "Tích hợp dọc Nhà máy Cái Mép + Nén định phí HQ xuống 5,4%":**
   * Ở quy mô 40–50 quán, chi phí HQ thường ngốn 10%–12% doanh thu. Khi cán mốc **1.117 quán**, Highlands chia nhỏ chi phí HQ Landmark 81 và ERP Dynamics 365 xuống còn **5,4% doanh thu** — tự động tặng thêm gần **+5 điểm % biên EBIT** so với các chuỗi cỡ trung, đồng thời Nhà máy Cái Mép 500 tỷ khóa chặt rủi ro biến động giá cà phê và mở khóa kênh CPG.
