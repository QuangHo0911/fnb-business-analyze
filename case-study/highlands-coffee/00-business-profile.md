# Hồ sơ Doanh nghiệp & Giải phẫu Thành công: Highlands Coffee (Stage 1)

* **Dự án:** `highlands-coffee` | **Góc nhìn trọng tâm:** Phân tích cấu trúc thành công của Highlands Coffee
* **Ngày cập nhật dữ liệu:** 18/12/2026 *(mỏ neo tài chính công bố gần nhất: BCTC Quý III/2026 của Jollibee Foods Corporation — JFC)*
* **Hợp đồng máy đọc:** [contracts/stage1-profile.json](./contracts/stage1-profile.json)
* **Quy ước bằng chứng:** `[T1: Fact]` *(BCTC kiểm toán / công bố chính thức JFC, đăng ký doanh nghiệp, thông cáo chính thức)* · `[T2: Proxy]` *(báo chí tài chính uy tín đối chiếu đa nguồn, dữ liệu ngành Vietdata/CafeF)* · `[T3: Assumption]` *(ước tính phân bổ nội bộ để lập mô hình, cần kiểm chứng chặng sau)*.

---

## 1. Luận điểm Cốt lõi (Core Thesis)

> **Tại sao Highlands Coffee trở thành chuỗi cà phê đầu tiên tại Việt Nam vượt mốc 1.000 cửa hàng (đạt 1.117 điểm bán toàn hệ thống cuối Q3/2026), tạo dòng tiền EBITDA ~1.100–1.300 tỷ VND/năm và được định giá 800 triệu USD — trong khi nhiều đối thủ đồng trang lứa phải thu hẹp hoặc tái cấu trúc?**

Thành công bền bỉ suốt 27 năm (1999–2026) của Highlands Coffee không đến từ "ly cà phê ngon nhất phân khúc thủ công" hay một chiến dịch truyền thông nhất thời, mà từ **cỗ máy 4 bánh răng kinh tế vận hành kỷ luật**:

1. **Định vị *Mass-Premium* & Kiềng ba chân thực đơn:** Mức giá phổ thông–trung cấp (29.000–65.000 VND) kết hợp bộ ba chủ lực *Phin Sữa Đá* (dòng tiền sáng, biên gộp cao) — *Trà Sen Vàng* (mở rộng tệp nữ/giới trẻ buổi trưa–chiều) — *Freeze Trà Xanh* (kéo tệp Gen Z, tăng giá trị hóa đơn buổi chiều–tối) giúp tối ưu công suất mặt bằng suốt 14–16 giờ/ngày.
2. **Ma trận bất động sản đa biến thể & kiểm soát 88% điểm bán tự vận hành:** Sở hữu `983/1.117` cửa hàng tự vận hành (`88,0%`) `[T1: Fact]`, Highlands tránh được bẫy mất chuẩn khi nhượng quyền đại trà, đồng thời không lệ thuộc đơn nhất vào mặt phố đắt đỏ mà phân bổ hài hòa giữa Góc ngã tư, TTTM, Chân đế cao ốc/khu đô thị và các định dạng tinh gọn (Kiosk trạm xăng, Drive-Thru, Flagship di sản).
3. **Tích hợp dọc chuỗi cung ứng công nghiệp:** Việc khánh thành **Nhà máy rang xay Cái Mép** (500 tỷ VND, 24.000 m², công suất giai đoạn 1 gần 10.000 tấn/năm, máy rang PROBAT Đức) vào tháng 4/2025 `[T1: Fact]` tạo ra lợi thế giá vốn (COGS) và độ ổn định hương vị mà chuỗi quy mô nhỏ không thể sao chép, đồng thời cấp nguồn cho mảng hàng đóng gói (CPG) và xuất khẩu.
4. **Cấu trúc vốn ngoại – quản trị chuỗi bài bản:** Hơn một thập kỷ đồng hành cùng Tập đoàn Jollibee (từ 2012) đã cung cấp nguồn lực tài chính và kỷ luật vận hành chuẩn QSR để nhân rộng từ ~50 quán lên >1.100 quán. Đến tháng 9/2026, VTI (David Thái) ký **thỏa thuận** mua lại 11% cổ phần với giá 2.300 tỷ VND (~88 triệu USD, định giá vốn chủ sở hữu ~800 triệu USD) — **đang chờ hoàn tất thủ tục pháp lý** để nâng tỷ lệ sở hữu lên 51% trước thềm IPO dự kiến Quý I/2027 `[T1: Fact]`.

---

## 2. Cấu trúc Pháp nhân, Lịch sử Vốn & Cổ đông (`[T1: Fact]`)

Highlands Coffee vận hành theo cấu trúc **3 lớp pháp nhân** rõ rệt nhằm tách bạch tài sản sở hữu, đơn vị vận hành bán lẻ và cổ đông sáng lập:

| Vai trò trong hệ thống | Tên pháp nhân đầy đủ | Mã số thuế | Đại diện pháp luật | Trụ sở / Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| **Đơn vị vận hành chuỗi bán lẻ VN** | **CÔNG TY CỔ PHẦN DỊCH VỤ CÀ PHÊ CAO NGUYÊN** *(Highland Coffee Service JSC)* | `0309965814` | Lê Thái Anh | Tầng 72, Landmark 81, 720A Điện Biên Phủ, TP.HCM. Cấp phép ngày **16/04/2010** `[T1: Fact]`. |
| **Công ty mẹ sở hữu hệ thống (Holding)** | **CÔNG TY CỔ PHẦN SF VŨNG TÀU** *(SF Vung Tau JSC)* | `3501919128` | Thái Phi Điệp *(David Thái)* | 102A Lê Hồng Phong, TP. Vũng Tàu. Nắm 100% Cà phê Cao Nguyên; từng ghi nhận tăng vốn điều lệ từ 19,9 tỷ lên 53,1 tỷ VND cuối 2015 `[T2: Proxy]`; là đối tượng giao dịch 800 triệu USD năm 2026 `[T1: Fact]`. |
| **Pháp nhân nhóm sáng lập Việt Nam** | **CÔNG TY CỔ PHẦN VIỆT THÁI QUỐC TẾ (VTI)** | `0100954070` | Thái Phi Điệp *(David Thái)* | Tầng 2, 35 Lê Văn Thiêm, Thanh Xuân, Hà Nội. Doanh nghiệp sáng lập thương hiệu năm **1999** `[T1: Fact]`. |

### Lịch sử gọi vốn, M&A & Lộ trình IPO (1999 – 2027)

* **1999 – 2002 (Khởi lập):** Doanh nhân Việt kiều David Thái (Thái Phi Điệp) sáng lập thương hiệu Highlands Coffee năm 1999 với sản phẩm cà phê đóng gói tại Hà Nội, mở quán đầu tiên đối diện Nhà thờ Đức Bà (TP.HCM) năm 2002 `[T1: Fact]`.
* **2012 (Cú hích vốn chiến lược với Jollibee):** Tập đoàn Jollibee Foods Corporation (JFC — Philippines) chi **25 triệu USD** mua 49% bộ phận kinh doanh tại Việt Nam và 60% bộ phận tại Hồng Kông của VTI thông qua liên doanh **SuperFoods Group** `[T1: Fact]`.
* **2016 – 2017 (Jollibee nắm chi phối 60%):** JFC nâng tỷ lệ sở hữu tại SuperFoods Group (sở hữu Highlands Coffee & Phở 24 lúc bấy giờ) lên **60%**, VTI giữ **40%**, mở giai đoạn tăng tốc mở mới hàng trăm cửa hàng/năm `[T1: Fact]`.
* **2022 – 2023 (Khảo sát bán cổ phần thiểu số):** Truyền thông quốc tế (Reuters) ghi nhận JFC từng cân nhắc bán 10–15% cổ phần Highlands Coffee ở mức định giá kỳ vọng ~800 triệu USD nhưng giữ lại toàn bộ cổ phần khi thị trường vốn thắt chặt `[T2: Proxy]`.
* **04/2025 (Hạ tầng sản xuất):** Khánh thành **Nhà máy rang xay Highlands Cái Mép** (KCN Phú Mỹ II, Bà Rịa – Vũng Tàu), vốn giai đoạn 1 **500 tỷ VND**, diện tích 24.000 m² `[T1: Fact]`.
* **06/2026 (Cột mốc 1.000 quán):** Ngày 12/06/2026 khai trương cửa hàng thứ **1.000** tại Việt Nam (Flagship 28 Thanh Niên, Tây Hồ, Hà Nội) `[T1: Fact]`.
* **09/2026 (VTI giành lại quyền chi phối trước IPO):** Công ty con của JFC (JSF Investments) ký thỏa thuận bán **11% cổ phần** tại **SF Vũng Tàu** cho **VTI** với giá **2.300 tỷ VND (~88 triệu USD)** — xác lập định giá vốn chủ sở hữu thực tế ở mức **800 triệu USD (~21.000 tỷ VND)** `[T1: Fact]`. Sau hoàn tất thủ tục pháp lý, **VTI nắm 51%** và **Jollibee nắm 49%**, tạo cấu trúc thuận lợi cho kế hoạch **IPO độc lập tại Việt Nam dự kiến Quý I/2027** (tư vấn bởi Morgan Stanley & HSC, dự kiến huy động 300–400 triệu USD) `[T2: Proxy]`.

---

## 3. Định vị, Khách hàng, Cấu trúc Doanh thu & Bối cảnh Cạnh tranh

### 3.1. Khoảng trống thị trường (White Space) & Phân khúc khách hàng
* **Khoảng trống bị chiếm lĩnh:** Trước thập niên 2010, thị trường cà phê Việt Nam bị chia đôi cực đoan: (1) cà phê vỉa hè/truyền thống giá 10.000–20.000 VND (thiếu máy lạnh, vệ sinh và độ đồng nhất), và (2) chuỗi ngoại/cao cấp giá 75.000–120.000 VND (như Starbucks, quá xa ví tiền đại chúng). Highlands dịch chuyển sắc bén từ phân khúc cao cấp ban đầu xuống **Mass-Premium (29.000–65.000 VND)** — bán *không gian máy lạnh, wifi, vị trí trung tâm, chuẩn phục vụ nhanh* với *hương vị Robusta/trà bản địa* mà số đông người Việt có thể uống hằng ngày `[T2: Proxy]`.
* **Tệp khách hàng đa thế hệ (phủ kín 3 khung giờ):**
  * **Sáng (07:00 – 10:30):** Dân văn phòng, kinh doanh tự do, tài xế/khách mua mang đi — kéo bởi **Phin Sữa Đá** (29.000 VND size S) và bánh mì que/bánh mì nóng.
  * **Trưa & Đầu chiều (11:30 – 16:30):** Dân văn phòng gặp đối tác, khách làm việc laptop, phái nữ — kéo bởi **Trà Sen Vàng**, Trà Thạch Đào, Trà Thanh Đào (45.000–55.000 VND).
  * **Chiều muộn & Tối (17:00 – 22:00):** Học sinh, sinh viên, Gen Z, gia đình đi TTTM — kéo bởi **Freeze Trà Xanh**, Cookies & Cream (55.000–65.000 VND).

### 3.2. Cơ cấu 3 nguồn thu chính
1. **Bán lẻ trực tiếp tại 983 cửa hàng tự vận hành (~88–90% doanh thu hợp nhất) `[T2: Proxy]`:** Bao gồm bán tại quán (Dine-in), mang đi (Takeaway) và giao hàng qua ứng dụng (ShopeeFood, GrabFood, Be, Highlands App).
2. **Nhượng quyền & Cung ứng nguyên liệu cho 134 cửa hàng nhượng quyền (~5–7% doanh thu) `[T3: Assumption]`:** Thu phí bản quyền (royalty), phí hỗ trợ vận hành và bán buôn cà phê rang xay/nguyên liệu chuẩn hóa (bao gồm thị trường Philippines ~38+ quán).
3. **Kênh Hàng tiêu dùng đóng gói — CPG & TMĐT (~4–6% doanh thu) `[T3: Assumption]`:** Cà phê rang xay đóng gói, cà phê hòa tan 3-in-1, cà phê lon uống liền (RTD) phân phối qua siêu thị, cửa hàng tiện lợi và Shopee/TikTok Shop — tận dụng trực tiếp công suất Nhà máy Cái Mép.

### 3.3. So sánh vị thế với các đối thủ trực tiếp (2025–2026)

| Chuỗi cà phê | Quy mô cửa hàng (2025–2026) | Mỏ neo tài chính / Xu hướng chiến lược | Nguồn & Tầng |
| :--- | :--- | :--- | :--- |
| **Highlands Coffee** | **1.117 quán** *(Q3/2026: 983 tự vận hành + 134 nhượng quyền)* | Dẫn đầu tuyệt đối. EBITDA 2025 đạt ~1.097 tỷ VND; 9T/2026 đạt ~992 tỷ VND (+25,2% YoY). Chuẩn bị IPO Q1/2027. | JFC Q3/2026 `[T1: Fact]` |
| **Phúc Long** *(Masan)* | **~230–250 quán** độc lập *(chưa tính kiosk WinCommerce)* | Đối thủ tăng trưởng mạnh nhất phân khúc trà–cà phê; doanh thu Q1/2026 đạt 569 tỷ VND (+34% YoY). | Báo cáo Masan / Báo Pháp luật `[T1: Fact]` |
| **Starbucks VN** | **~127–140 quán** | Định vị cao cấp (70–120k/ly), biên đơn hàng cao, mở rộng chọn lọc, ít cạnh tranh trực diện về giá với Highlands. | Vietstats / BBW 2026 `[T2: Proxy]` |
| **Katinat** | **~115+ quán** | Tăng trưởng nóng ở góc phố trung tâm TP.HCM & Hà Nội, tập trung tệp Gen Z & check-in; vượt The Coffee House về số điểm bán. | BBW 2026 `[T2: Proxy]` |
| **The Coffee House** *(Golden Gate)* | **Thu hẹp còn ~78–93 quán** *(giảm từ đỉnh >150 quán)* | Đi ngược dòng thị trường: sau khi về tay Golden Gate, chủ động đóng hàng loạt mặt bằng chi phí cao để cắt lỗ & tái cấu trúc. | Markettimes / BBW 2026 `[T2: Proxy]` |

---

## 4. Danh mục Mặt bằng (Portfolio Variants — Tổng 1.117 cửa hàng Q3/2026)

Dựa trên công bố chính thức của **Jollibee Foods Corporation Quý III/2026** (`1.117` cửa hàng toàn cầu = `983` tự vận hành + `134` nhượng quyền) `[T1: Fact]` kết hợp cấu trúc phân loại mặt bằng đặc thù của Highlands Coffee tại Việt Nam (`https://www.highlandscoffee.com.vn/vn/he-thong-cua-hang.html`), danh mục được chia thành **5 biến thể mặt bằng (Store Variants)** có cấu trúc chi phí thuê, lưu lượng và biên lợi nhuận khác biệt:

| Mã | Biến thể Mặt bằng (Variant) | Số quán ước tính | Tỷ trọng | Mô hình sở hữu | Vai trò dòng tiền & Đặc trưng vận hành |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`V1`** | **Street Corner & Townhouse** *(Mặt phố / Góc ngã tư)* | **410** `[T3]` | 36,7% | Tự vận hành | **Cỗ máy tạo doanh thu & độ phủ cốt lõi.** Diện tích 150–250 m², 1–2 tầng, mở 07:00–22:30/23:00; giữ lưu lượng đều cả 3 khung giờ (Sáng Phin, Chiều làm việc, Tối tụ tập). |
| **`V2`** | **Mall & Commercial Center** *(TTTM: Vincom, Aeon, Lotte, Estella...)* | **245** `[T3]` | 21,9% | Tự vận hành | **Máy hút khách cuối tuần & gia đình.** Mở theo giờ TTTM (09:30–22:00); tỷ trọng Freeze/Trà & bánh cao đẩy AOV lên đỉnh; chi phí thuê gắn với doanh thu (*fixed + % revenue share*). |
| **`V3`** | **Office & Residential Base** *(Chân đế cao ốc văn phòng & khu đô thị)* | **230** `[T3]` | 20,6% | Tự vận hành | **Cỗ máy lặp lại tần suất cao ngày thường.** Tập trung khách văn phòng & cư dân (Thứ 2–6), tỷ trọng Takeaway & Delivery (ShopeeFood/GrabFood) cao; giá thuê/m² mềm hơn mặt phố, Store EBIT bền vững nhất. |
| **`V4`** | **Flagship Heritage & Agile Formats** *(Di sản, Sân bay, Bệnh viện, Kiosk PVOil, Drive-Thru)* | **98** `[T3]` | 8,8% | Tự vận hành | **Hai cực biên độ chiến lược:** (a) Flagship biểu tượng (28 Thanh Niên, Nhà Hát Lớn, Dinh Độc Lập) làm "biển quảng cáo sống"; (b) Kiosk trạm xăng (1–2 nhân sự) & Drive-Thru (xe máy + ô tô 3–5 phút) tối ưu vòng quay CapEx. |
| **`V5`** | **Franchised & International** *(Nhượng quyền VN & Philippines)* | **134** `[T1]` | 12,0% | Nhượng quyền | **Đòn bẩy tài sản nhẹ (Asset-light).** Gồm ~38–45 quán tại Philippines và các điểm nhượng quyền/hợp tác mặt bằng chọn lọc tại VN; tạo dòng thu phí bản quyền + bán buôn cà phê rang xay biên cao mà không gánh CapEx/thuê mặt bằng. |
| **Tổng** | **Toàn hệ thống Highlands Coffee (Q3/2026)** | **1.117** `[T1]` | **100,0%** | **983 Tự vận hành / 134 Nhượng quyền** | Khớp 100% số lượng cửa hàng theo BCTC Q3/2026 của Tập đoàn Jollibee (JFC). |

> **Phân bổ địa lý `[T2: Proxy]`:** TP.HCM và Hà Nội là hai thị trường trụ cột chiếm phần lớn mạng lưới Việt Nam; tiếp theo là các đô thị loại 1 và trung tâm du lịch/công nghiệp (Đà Nẵng, Hải Phòng, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu, Cần Thơ, Nha Trang) cùng nhánh quốc tế tại Philippines.

---

## 5. Mỏ neo Tài chính Công khai (`Public Financial Anchors`)

| Chỉ tiêu | Giá trị ghi nhận | Kỳ / Mốc | Nguồn đối chiếu & Tầng |
| :--- | :--- | :--- | :--- |
| **Doanh thu thuần Cà phê Cao Nguyên** | **~3.569 tỷ VND** *(2022)* → **~4.000 tỷ VND** *(2023)* → **>4.500 tỷ VND** *(ước tính 2024)* | 2022–2024 | Vietdata / Báo Pháp Luật / Công Lý `[T2: Proxy]` |
| **Doanh thu đơn vị quản lý SuperFoods** | **>11,9 tỷ PHP (+17% YoY)** *(báo chí VN quy đổi ~4.946 tỷ VND ≈ 415,63 VND/PHP; gồm nhiều mảng ngoài Highlands)* | FY 2025 | BCTC JFC tổng hợp qua VnExpress `[T1: Fact]` |
| **Lợi nhuận EBITDA Highlands Coffee** | **2,34 tỷ PHP** *(2024)* → **2,48 tỷ PHP (+5,7% YoY)** *(2025)* → **2,39 tỷ PHP (+25,2% YoY)** *(9T/2026)*. *Lưu ý: khi tính biên đối chiếu phải giữ nguyên tệ **PHP** (`2,48 / 11,9 = 20,84%` trên mẫu số SuperFoods rộng hơn Highlands); báo chí VN quy đổi từng kỳ khác tỷ giá (448,7 / 442,3 / 415,0 VND/PHP) nên tuyệt đối không chia chéo VND!* | 2024 – 9T/2026 | BCTC JFC (Q4/2025, Q1–Q3/2026) qua VnExpress, CafeF, Tuổi Trẻ `[T1: Fact]` |
| **Tăng trưởng doanh số toàn hệ thống (System-Wide Sales)** | **+15,7% YoY** *(FY 2025)* · **+46,7% YoY** *(Q2/2026)* · **+40,7% YoY** *(Q3/2026)* | 2025 – Q3/2026 | BCTC JFC qua VIR, The Investor `[T1: Fact]` |
| **Tăng trưởng cùng cửa hàng (SSSG)** | **+17,2%** *(một số giai đoạn 2025)* · **+8% đến +11%** *(Q1/2026)* | 2025 – 2026 | BCTC JFC qua The Investor, Nhà Đầu Tư `[T1: Fact]` |
| **Lợi nhuận sau thuế đơn lẻ Cà phê Cao Nguyên** | **~55 tỷ** *(2019)* → **~80 tỷ** *(2020)* → **-19 tỷ** *(2021 COVID)* → **~265–270 tỷ** *(2022)* → **~180 tỷ** *(2023)* | 2019–2023 | Vietdata / CafeF / Báo Pháp Luật `[T2: Proxy]` |
| **Định giá vốn chủ sở hữu thực tế (Implied Equity Value)** | **800 triệu USD (~21.000 tỷ VND)** *(dựa trên giao dịch VTI mua 11% SF Vũng Tàu giá 2.300 tỷ VND / 88 triệu USD)* | 09/2026 | Công bố JFC & VTI qua CafeF, VietnamFinance, The Investor `[T1: Fact]` |
| **Hạ tầng sản xuất — Nhà máy Cái Mép** | **500 tỷ VND** vốn GĐ1 · **24.000 m²** · Công suất GĐ1 **~10.000 tấn/năm** *(tối đa 75.000 tấn/năm)* · Máy rang **PROBAT (Đức)** | Khánh thành 04/2025 | Thông cáo Highlands Coffee, VnExpress, Báo Tin Tức `[T1: Fact]` |

---

## 6. Nhật ký Đính chính & Đối chiếu Đa nguồn (`Corrections Log` — Medium Gate `MG-01`)

Để đảm bảo không lẫn lộn giữa số liệu cũ, số mục tiêu dài hạn và con số thực tế đã kiểm toán, mọi sai khác giữa các nguồn đã được đối chiếu và chuẩn hóa trước khi chuyển sang Stage 2:

1. **Quy mô cửa hàng (850 vs 985 vs 1.000 vs 1.062 vs 1.117):**
   * *Sai khác thường gặp:* Nhiều bài phân tích đầu 2026 vẫn trích dẫn 850 quán (cuối 2024) hoặc dừng ở mốc truyền thông "1.000 quán" (sự kiện ngày 12/06/2026 tại 28 Thanh Niên, Hà Nội).
   * *Chuẩn hóa `[T1: Fact]`:* Khóa mốc mới nhất từ BCTC **Quý III/2026 của JFC** là **1.117 cửa hàng** toàn hệ thống (trong đó **983 tự vận hành** và **134 nhượng quyền**, gồm cả nhánh Philippines). Các mốc trước đó (850 → 985 → 1.011 → 1.062 → 1.117) được dùng để tính tốc độ mở mới (~132 quán ròng trong 9 tháng đầu 2026).
2. **Tỷ lệ sở hữu Jollibee vs VTI (60/40 vs 49/51):**
   * *Sai khác thường gặp:* Hầu hết tài liệu trước tháng 9/2026 ghi nhận Jollibee nắm 60% chi phối.
   * *Chuẩn hóa `[T1: Fact]`:* Cuối tháng 9/2026, JFC và VTI ký thỏa thuận chuyển nhượng 11% cổ phần **SF Vũng Tàu** (giá 2.300 tỷ VND) để chuyển sang **51% VTI / 49% Jollibee**; tính đến báo cáo Q3/2026, thương vụ đang hoàn tất các thủ tục chấp thuận pháp lý cuối cùng trước lộ trình IPO Q1/2027.
3. **Tin đồn "nhượng quyền cá nhân 3,5–5 tỷ VND":**
   * *Sai khác thường gặp:* Nhiều trang blog F&B liệt kê gói nhượng quyền cá nhân 3,5–5 tỷ, phí 7% royalty + 5% marketing như thể Highlands mở bán franchise đại trà.
   * *Chuẩn hóa `[T1: Fact]`:* Số liệu JFC Q3/2026 chứng minh **88,0% (983/1.117)** cửa hàng là công ty tự sở hữu và tự vận hành; chỉ **12,0% (134 quán)** là nhượng quyền (tập trung ở đối tác chiến lược/mặt bằng lớn và thị trường Philippines). Mô hình tài chính ở Stage 3 sẽ phản ánh đúng cơ cấu 88% tự vận hành / 12% nhượng quyền này.
4. **Công suất thực tế vs Công suất mục tiêu của Nhà máy Cái Mép:**
   * *Sai khác thường gặp:* Một số bài báo giật tít công suất "75.000 tấn/năm".
   * *Chuẩn hóa `[T1: Fact]`:* Con số **~10.000 tấn/năm** là công suất **giai đoạn 1** vận hành từ tháng 4/2025 (vốn 500 tỷ VND); **75.000 tấn/năm** là quy mô mục tiêu tối đa sau khi hoàn thiện toàn bộ các giai đoạn mở rộng.
5. **Chênh lệch giữa EBITDA (~1.097 tỷ VND năm 2025) và LNST đơn lẻ Cà phê Cao Nguyên (~180–270 tỷ VND giai đoạn 2022–2023):**
   * *Giải trình kế toán:* (a) EBITDA đo dòng tiền vận hành trước khấu hao (D&A), lãi vay và thuế — với tốc độ mở >100–150 quán mới/năm và xây nhà máy 500 tỷ, chi phí khấu hao CapEx rất lớn; (b) Số liệu EBITDA của JFC phản ánh toàn hệ thống Highlands (hợp nhất SuperFoods/SF Vũng Tàu), trong khi LNST đơn lẻ của Cà phê Cao Nguyên bị ảnh hưởng bởi chi phí phân bổ nội bộ, thuế TNDN và đầu tư mở rộng. Stage 3 sẽ xây dựng cầu nối đầy đủ từ **Store-level EBIT → Consolidated EBITDA → EBIT → Net Income**.

---

*Trạng thái Medium Gate `MG-01`: **PASS** (đối chiếu >= 2 nguồn độc lập cho 5 cụm dữ liệu trọng yếu).*
