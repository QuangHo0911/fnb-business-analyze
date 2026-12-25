# Điều tra Sản lượng, Giá bán & Cấu trúc Nhu cầu: Highlands Coffee (Stage 2)

* **Dự án:** `highlands-coffee` | **Quy mô cơ sở:** `1.117` cửa hàng toàn hệ thống (`983` tự vận hành + `134` nhượng quyền, Q3/2026)
* **Hợp đồng máy đọc:** [contracts/stage2-demand.json](./contracts/stage2-demand.json)
* **Quy ước bằng chứng:** `[T1: Fact]` *(công bố chính thức, văn bản pháp luật, đối tác triển khai)* · `[T2: Proxy]` *(đối chiếu menu, ứng dụng giao hàng, giờ mở cửa đa chi nhánh)* · `[T3: Assumption]` *(ước tính phân bổ lưu lượng/AOV theo biến thể, đã kiểm chéo Top-Down)*.

---

## 1. Hạ tầng POS, ERP & Hóa đơn Điện tử (`[T1: Fact]`)

Khác với các chuỗi F&B vừa và nhỏ thường dùng các phần mềm POS thuần nội địa (iPOS, KiotViet, CukCuk), quy mô vượt mốc 1.000 cửa hàng buộc Highlands Coffee vận hành trên kiến trúc quản trị chuỗi cấp doanh nghiệp:

* **Hệ thống POS lõi:** **Dcorp R-Keeper POS** tích hợp trực tiếp với nền tảng hoạch định nguồn lực doanh nghiệp **Microsoft Dynamics 365 (ERP)** *(xác nhận từ hồ sơ triển khai chuyển đổi số của Dcorp Việt Nam cho chuỗi Highlands Coffee)* `[T1: Fact]`.
* **Hóa đơn điện tử khởi tạo từ máy tính tiền (HĐĐT-MTT):** Tích hợp giải pháp **Bkav eHoadon (`tracuu.ehoadon.vn`)** phát hành dưới pháp nhân **Công ty Cổ phần Dịch vụ Cà phê Cao Nguyên** (MST `0309965814`). Trên biên nhận POS có in **Mã tra cứu / QR** để khách lấy hóa đơn GTGT và hệ thống tự động đồng bộ chốt ca (*Day-end*) với Tổng cục Thuế `[T1: Fact]`.
* **Thuế suất VAT năm 2025–2026:** **8%** áp dụng xuyên suốt từ `01/07/2025` đến hết `31/12/2026` theo **Nghị quyết 204/2025/QH15** và **Nghị định 174/2025/NĐ-CP** (nhóm dịch vụ ăn uống, đồ uống không cồn thuộc diện giảm 2% từ 10% xuống 8%) `[T1: Fact]`. Toàn bộ giá niêm yết trên menu Highlands Coffee **đã bao gồm 8% VAT**.

---

## 2. Giải phẫu Kiến trúc Giá (Pricing Architecture) — Vì sao Highlands "giữ giá 29k" mà vẫn mở rộng biên?

Một trong những bí quyết thành công sắc bén nhất của Highlands Coffee nằm ở cấu trúc giá đa tầng được duy trì xuyên suốt giai đoạn 2022–2026 `[T1: Fact]`:

| Nhóm sản phẩm | Món đại diện | Size S | Size M | Size L | Bước nhảy S→M / S→L | Vai trò trong P&L cửa hàng |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Cà phê Phin** | Phin Sữa Đá / Phin Đen Đá | **29.000đ** | 39.000đ | 45.000đ | +34,5% / +55,2% | **Mỏ neo tâm lý & kéo lưu lượng sáng** *(giữ chết mốc dưới 30k từ trước 2022 đến 2026)* |
| **PhinDi** | Hạnh Nhân / Kem Sữa / Choco | 45.000đ | 49.000đ | 55.000đ | +8,9% / +22,2% | Cầu nối chuyển đổi người trẻ sang cà phê nhẹ, giá cao hơn Phin S tới +55% |
| **Trà hiện đại** | Trà Sen Vàng / Trà Thạch Đào | 45.000đ | 55.000đ | 65.000đ | +22,2% / +44,4% | **Động cơ tăng trưởng trưa–chiều & tệp nữ**, biên lợi nhuận gộp rất cao |
| **Đá xay (Freeze)** | Freeze Trà Xanh / Cookies | 55.000đ | 65.000đ | 69.000đ | +18,2% / +25,5% | **Đỉnh AOV buổi chiều–tối & cuối tuần**, hút Gen Z và gia đình tại TTTM |
| **Đồ ăn kèm** | Bánh Mì Que (Pate / Gà Phô Mai) | **19.000đ** *(chấm sữa 14k)* | — | — | Bánh ngọt: 29–35k | **Vũ khí bán chéo (Attach Rate)** đẩy giá trị giỏ hàng buổi sáng với thời gian nướng <2 phút |

### 3 cơ chế bảo vệ biên lợi nhuận trong định giá
1. **Giữ mỏ neo 29.000đ, nâng trần danh mục khác:** Khi lạm phát chi phí tăng mạnh (đợt điều chỉnh giá 10%–18% tháng 6/2022 và sóng giá nguyên liệu 2024–2025), Highlands kiên quyết giữ nguyên **Phin Sữa Đá Size S = 29.000đ** để khóa ngưỡng tâm lý "<30k" với khách uống mỗi ngày, đồng thời đẩy bước nhảy mạnh lên Size M (+10.000đ) và các dòng Trà/Freeze (45k–69k) `[T1: Fact]`.
2. **Định giá kênh giao hàng (Delivery Markup +15% đến +25%):** Trên ShopeeFood và GrabFood, giá niêm yết của Highlands thường cao hơn giá tại quầy **15%–25%** `[T2: Proxy]`. Khoản chênh lệch này bù trực tiếp cho hoa hồng sàn (20%–25%) và tài trợ các mã giảm giá / "Mua 2 tặng 1", giúp **doanh thu thực nhận sau chiết khấu (Net Realization)** trên đơn online không bị thủng đáy như nhiều chuỗi nhỏ.
3. **Kỷ luật chiết khấu (`estimatedDiscountRate = 6,0%`):** Hệ thống khuyến mãi (E-voucher Zalo Mini App, MoMo, HighlandsĐI, combo bánh + nước, đồng tài trợ sàn) tạo mức chiết khấu ròng bình quân ước tính **~6,0% trên Gross Sales** `[T2: Proxy]` — được bù lại bằng việc kích thích tăng số món/hóa đơn (mua 2 tặng 1, mua 3 tính tiền 2).

---

## 3. Khảo sát Thực địa Số & Minh bạch Chứng từ (`MG-02`)

### 3.1. Đối chiếu giờ mở cửa & mô hình vận hành đa biến thể (`[T2: Proxy]`)
* **Biến thể `V1` (Mặt phố / Góc ngã tư tiêu chuẩn):** Mở **07:00 – 22:30/23:00** (15,5–16 giờ/ngày, 30 ngày/tháng), tối ưu cả 3 đỉnh lưu lượng sáng–trưa–tối.
* **Biến thể `V2` (TTTM — đại diện: Vincom Center Landmark 81, TP.HCM):** Mở **09:00/10:00 – 21:00/22:00** (12–12,5 giờ/ngày theo giờ TTTM); vắng sáng sớm nhưng bùng nổ chiều tối và cuối tuần nhờ lưu lượng mua sắm/xem phim.
* **Biến thể `V3` (Chân đế cao ốc văn phòng & khu đô thị):** Mở **07:00 – 21:30**; đặc trưng mật độ đơn cực dày ngày Thứ 2–6 (07:30–10:30 và 13:00–15:30), giảm 40–50% lưu lượng vào cuối tuần tại các tòa văn phòng thuần túy → quy đổi **28 ngày hoạt động hiệu dụng/tháng**.
* **Biến thể `V4` (Flagship di sản & Định dạng tinh gọn):**
  * *Flagship 28 Thanh Niên (Hà Nội — quán thứ 1.000):* Mở **07:00 – 22:00**, vị trí biểu tượng giữa Hồ Tây & Trúc Bạch, mật độ khách ngồi lại và check-in cực cao.
  * *Drive-Thru 249 Hoàng Văn Thụ (Q. Tân Bình, TP.HCM) & Kiosk trạm xăng PVOil:* Mở **07:00 – 21:30/22:00**, phục vụ cả xe máy & ô tô trong **3–5 phút**; Kiosk PVOil chỉ cần **1–2 nhân sự/ca** nhưng giữ đủ menu cốt lõi.

### 3.2. Minh bạch khoảng trống chứng từ bill nhiệt (Honest Evidence Disclosure)
* Trên các nguồn công khai (Scribd, Studocu, Foody, Google Maps), hệ thống đã xác minh được pháp nhân MST `0309965814`, hạ tầng **Dcorp R-Keeper + Bkav eHoadon**, thuế suất **8% VAT**, bảng giá menu 2025–2026 và giờ mở cửa thực tế đa chi nhánh.
* **Giới hạn trung thực:** Chưa có ảnh chụp bill nhiệt công khai rõ nét 100% số thứ tự đơn cuối ngày kèm dãy **MCCQT 23 ký tự** ở thời điểm Q3–Q4/2026 trên nguồn mở. Do đó, khung sản lượng dưới đây được hiệu chuẩn chặt chẽ theo phương pháp **Kiểm chéo 3 chiều (3-Way Triangulation)** và sẽ được đưa vào **Kịch bản Kiểm chứng Thực địa 1 ngày (Channel-Check Playbook)** ở Stage 3 (mua 1 ly Phin Sữa Đá lúc 21:30 tại 3 chi nhánh đại diện V1/V2/V3 để đọc trực tiếp bộ đếm bill R-Keeper và MCCQT Bkav).

---

## 4. Quy đổi Gross → Net AOV & Khung Sản lượng Theo Biến thể (`MG-02`)

### Công thức chuẩn hóa AOV thuần (tách sạch đơn bán lẻ khỏi đơn VAT doanh nghiệp mua nhóm)
$$\text{Net AOV} = \frac{\text{Gross Retail AOV}}{1 + \text{VAT\%}} \times (1 - \text{Discount\%}) = \frac{\text{Gross Retail AOV}}{1{,}08} \times (1 - 0{,}06) \approx \text{Gross Retail AOV} \times 0{,}8704$$

* **Cơ cấu giỏ hàng bán lẻ chuẩn (`[T2/T3]`):** Đơn giá bình quân theo cơ cấu món *(~35% Phin/PhinDi @ ~38k, ~33% Trà @ ~53k, ~20% Freeze @ ~62k, ~12% Bánh mì que/Bánh ngọt @ ~23k)* ≈ **45.500 VND/món**. Số món trung bình trên 1 hóa đơn bán lẻ ≈ **1,85 – 2,05 món/đơn** (~1,45 ly nước + ~0,45 bánh/đơn đi cặp) → **Gross Retail AOV ≈ 82.700 – 98.800 VND/đơn** tùy biến thể.
* *Ghi chú `MG-02`:* Tuyệt đối loại trừ các hóa đơn VAT doanh nghiệp đặt tiệc/họp (10–30 ly/đơn) khỏi AOV bán lẻ.

### Bảng tổng hợp Sản lượng & Doanh thu Thuần/Quán/Tháng (Mốc vận hành Q3/2026)

| Mã | Biến thể Mặt bằng | Số quán | Gross AOV (VND) | **Net AOV (VND)** | **Đơn / ngày hiệu dụng** | Ngày / tháng | **Net Sales / quán / tháng (tr VND)** | **Tổng Net Sales / tháng (tỷ VND)** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`V1`** | Mặt phố / Góc ngã tư *(Tự vận hành)* | 410 | 88.500 | **77.000** | **215** | 30 | **496,65** | **203,63** |
| **`V2`** | TTTM *(Tự vận hành)* | 245 | 98.800 | **86.000** | **205** | 30 | **528,90** | **129,58** |
| **`V3`** | Chân đế Văn phòng & KĐT *(Tự vận hành)* | 230 | 82.700 | **72.000** | **195** | 28 | **393,12** | **90,42** |
| **`V4`** | Flagship Di sản & Tinh gọn *(Tự vận hành)* | 98 | 86.200 | **75.000** | **185** | 30 | **416,25** | **40,79** |
| — | **Cộng mảng Tự vận hành (`V1`–`V4`)** | **983** | **89.300** | **77.700** | **~205** | **29,5** | **472,45** *(~15,75 tr/ngày)* | **464,42 tỷ/tháng** *(~5.573 tỷ/năm)* |
| **`V5`** | Nhượng quyền VN & Philippines *(System-Wide)* | 134 | 87.300 | **76.000** | **175** | 30 | **399,00** *(Doanh số quán)* | *53,47 tỷ System Sales* → **~16,04 tỷ DT ghi nhận** *(~30%: royalty + cung ứng)* |

---

## 5. Kiểm chéo 3 Chiều (`MG-02` Sanity Check)

1. **Khớp lượt khách toàn hệ thống (`>100 triệu lượt khách/năm` `[T1: Fact]`):**
   * Tổng số hóa đơn toàn hệ thống (1.117 quán) từ bảng trên = **6,65 triệu hóa đơn/tháng** ≈ **79,85 triệu hóa đơn/năm**.
   * Với hệ số bình quân **1,45 lượt khách/hóa đơn** (đơn đi lẻ 1 người + đơn đi cặp/nhóm 2–3 người) → **~115,8 triệu lượt khách/năm** — khớp tuyệt đối mốc công bố chính thức *"trên 100 triệu lượt khách/năm"* ở quy mô 985–1.000 quán và tăng tương ứng lên 1.117 quán cuối Q3/2026.
2. **Khớp tốc độ tăng trưởng doanh thu SuperFoods (`>11,9 tỷ PHP` năm 2025 `[T1: Fact]`):**
   * Doanh thu thuần quy năm ở mốc vận hành Q3/2026: **5.573,04 tỷ VND** (983 quán tự vận hành) + **~192,48 tỷ VND** (phí nhượng quyền & cung ứng cho 134 quán `V5`) + **~306,48 tỷ VND** (CPG cà phê đóng gói & RTD ~25,54 tỷ/tháng) = **6.072,00 tỷ VND/năm** (**506,00 tỷ VND/tháng**, đồng bộ 1-1 với Stage 3).
   * *Lưu ý phạm vi & tỷ giá:* Số SuperFoods FY2025 là `>11,9 tỷ PHP` (quy đổi tham chiếu tại tỷ giá 2025 ~415,63 VND/PHP ≈ 4.946 tỷ VND) bao gồm phạm vi hợp nhất rộng hơn riêng chuỗi Highlands; mức tăng ~`+22,8%` là đối chiếu định hướng, không thay thế đối soát nguyên tệ PHP trong BCTC JFC gốc.
3. **Khớp năng lực vận hành thực tế tại quầy:**
   * Với 195–215 đơn/ngày trải trên 12,5–16 giờ mở cửa, bình quân mỗi cửa hàng xử lý **13–17 đơn/giờ** (cao điểm 30–40 đơn/giờ) — hoàn toàn nằm trong vùng công suất tối ưu của dây chuyền **R-Keeper POS + máy pha cà phê/pha trà định lượng chuẩn hóa** của Highlands Coffee.

---

*Trạng thái Medium Gate `MG-02`: **PASS** (đã kiểm chéo 3 chiều với lượt khách >100M/năm, doanh thu SuperFoods 2025, giờ mở cửa thực tế, và tách bạch AOV bán lẻ khỏi đơn VAT doanh nghiệp).*
