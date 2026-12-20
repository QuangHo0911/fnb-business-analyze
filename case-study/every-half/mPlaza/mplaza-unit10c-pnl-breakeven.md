# Every Half Coffee Roasters — Phân Tích P&L, CapEx, OpEx & Điểm Hòa Vốn Chi Nhánh mPlaza (`Unit 10C`)

> **Phạm vi:** Hồ sơ độc lập cho chi nhánh **Every Half Coffee Roasters - mPlaza (`STORE #31`, `Phòng 10C, Tầng Trệt, mPlaza Saigon, 39 Lê Duẩn, Q.1, TP.HCM`)** — **không** ghi đè lên mô hình hợp nhất 47 cửa hàng trong [01-monthly-financial-statements.md](../01-monthly-financial-statements.md).
> **Ngày lập:** 20/12/2026 | **Đơn vị:** Triệu VNĐ (trừ khi ghi rõ `VNĐ` / `USD`) | **Tỷ giá tham chiếu:** `25.400 VNĐ/USD`
> **Chuẩn trình bày:** USAR cấp cửa hàng (`Net Sales − COGS − Total Loaded Labor − Controllable OpEx − Occupancy − D&A = Store EBIT`), ghi nhận chi phí theo giá **chưa VAT** (chuẩn P&L doanh nghiệp kê khai thuế GTGT khấu trừ; phần dòng tiền gồm VAT được ghi chú tách bạch).

---

## TÓM TẮT ĐIỀU HÀNH (EXECUTIVE SUMMARY)

| Chỉ tiêu (Triệu VNĐ/tháng) | **Baseline V1 cũ** *(trong repo, `30–40 m²`)* | mPlaza Thấp *(`60 m²`)* | **mPlaza Cơ sở** *(`70 m²`)* | mPlaza Cao *(`80 m²`)* |
| :--- | :---: | :---: | :---: | :---: |
| **Tổng CapEx đầu tư ban đầu** | `800,0` | `950,9` | **`1.431,0`** | `1.997,8` |
| **Cọc `3` tháng** *(thuê + CAM, chưa VAT — ghi BS)* | — | `235,5` | **`330,7`** | `499,9` |
| **Tổng tiền mặt ban đầu (`CapEx + Cọc`)** | — | `1.186,4` | **`1.761,7`** | `2.497,7` |
| **Tiền thuê + CAM (chưa VAT 10%)** | `55,5` *(ước gộp)* | `78,5` | **`110,2`** | `166,6` |
| **Nhân sự đầy đủ (`Total Loaded Labor`)** | `61,4` | `58,78` | **`66,92`** | `82,25` |
| **Định phí OpEx (`19` dòng, chưa VAT)** | *(gộp chung `45,9`)* | `11,66` | **`19,25`** | `30,19` |
| **Khấu hao CapEx (`D&A`, `60 / 48 / 36` tháng)** | `22,2` *(`36`th)* | `15,8` | **`29,8`** | `55,5` |
| **Tổng Định phí (`kể cả D&A`)** | — | `164,74` | **`226,17`** | `334,54` |
| **Biến phí `%` (`COGS + Var OpEx`)** | — | `29,92%` | **`34,22%`** | `39,32%` |
| **Biên đóng góp (`Contribution Margin %`)** | — | `70,08%` | **`65,78%`** | `60,68%` |
| **Hòa vốn tiền mặt (`EBITDA = 0`, Net Sales)** | — | `212,5` | **`298,5`** | `459,9` |
| **Hòa vốn đầy đủ (`EBIT = 0`, Net Sales)** | — | `235,1` | **`343,8`** | `551,3` |
| **Bill/ngày để `EBIT = 0`** *(`30` ngày, `Net AOV 96k`)* | — | `82 bill` | **`119 bill`** | `191 bill` |
| **Bill/ngày để `EBIT = 0`** *(`26` ngày, `Net AOV 96k`)* | — | `94 bill` | **`138 bill`** | `221 bill` |
| **Doanh thu Net để đạt `15%` Store EBIT (chuẩn DSG)** | — | `299,1` | **`445,4`** | `732,4` |
| **Store EBIT tại mốc `370,0 tr` Net của V1** | **`+75,85` (`20,5%`)** | `+94,6` (`25,6%`) | **`+17,2` (`4,7%`)** | `-110,0` (`-29,7%`) |

**Phát hiện cốt lõi:** 3 giả định của Baseline V1 (`30–40 m²`, CapEx `800 tr`, thuê `55,5 tr`) **thấp hơn đáng kể thực tế nhìn thấy tại `Unit 10C` mPlaza** (`~60–80 m²` với `~24` chỗ ngồi, bộ máy `La Marzocco 2G` + `2 Anfim` + `1 single-dose` + `4` vòi Cold Brew/Nitro + máy làm đá + nội thất gỗ/inox). Ở kịch bản **Cơ sở**, tại đúng doanh thu `370 tr/tháng` của V1, **Store EBIT của mPlaza chỉ đạt `+17,2 tr/tháng` (`4,7%`)** thay vì `20,5%`. Để đạt biên **`15%`** (mốc quán trưởng thành của DSG), chi nhánh phải đạt khoảng **`445,4 tr Net/tháng`** (`~155 bill/ngày` mở đủ `30` ngày `@ Net AOV 96.000đ`).

---

## Bộ dữ liệu CSV đi kèm

- [mplaza-capex.csv](./mplaza-capex.csv) — 43 dòng CapEx (`1 hạng mục = 1 dòng`), dự phòng `5%`, cọc `3` tháng và `D&A`.
- [mplaza-opex.csv](./mplaza-opex.csv) — 8 dòng điện năng thiết bị, 19 dòng Định phí OpEx, 3 dòng Biến phí OpEx `%`.
- [mplaza-cogs-menu.csv](./mplaza-cogs-menu.csv) — 30 món `beFood` (`1 món = 1 dòng`), giá Gross/Net, COGS từng món, Mix `%` và Actual COGS `%`.
- [mplaza-labor.csv](./mplaza-labor.csv) — 7 dòng nhân sự Cơ sở (`1 vị trí = 1 dòng`), gắn nhãn bằng chứng riêng từng dòng.
- [mplaza-pnl-breakeven.csv](./mplaza-pnl-breakeven.csv) — Tổng hợp P&L, hòa vốn, mục tiêu `15%` EBIT và đối chiếu mốc `370 tr` của V1.

---

## PHẦN 1: HỒ SƠ CỬA HÀNG, BỐI CẢNH KHU VỰC & KHOẢNG TRỐNG DỮ LIỆU

### 1.1. Thông tin đã xác minh về chi nhánh mPlaza
- **Tên & Mã:** `Every Half Coffee Roasters - mPlaza` (`STORE #31`) `[T1 — everyhalf.vn/page/store]`.
- **Địa chỉ:** `Phòng 10C (Unit 10C), Tầng Trệt (Ground Floor), Tòa nhà mPlaza Saigon, 39 Lê Duẩn, P. Bến Nghé (P. Sài Gòn), Q.1, TP.HCM` `[T1 — everyhalf.vn; mã phòng 10C từ food.be.com.vn]`.
- **Điện thoại:** `0838 999 057` · **Google Maps:** `4,9★ / 73 đánh giá` · **Mức giá hiển thị:** `₫1–100.000/người` `[T1 — google.com]`.
- **Pháp nhân:** `CÔNG TY CỔ PHẦN EVERY HALF BEAN` (`MST 0316718291`, trụ sở `232/15 Võ Thị Sáu, P. Xuân Hòa, TP.HCM`) `[T1 — everyhalf.vn]`.
- **Mâu thuẫn giờ mở cửa cần gọi xác minh:**
  - **Google Maps** *(kiểm tra trực tiếp tối Chủ nhật lúc ~21:50 hiển thị `Closed · Opens 7 AM Mon`)*: **`07:00 – 18:00` cả 7 ngày/tuần** `[T1 — google.com]`.
  - **Website chính thức** (`everyhalf.vn/location` & `/en/location`): **`07:00 – 21:30` mỗi ngày** `[T1 — everyhalf.vn]`.
  - Mô hình này tạm chốt **`07:00 – 18:00`** theo Google Maps; nếu thực tế mở tới `21:30`, quỹ lương phải cộng thêm 1 ca tối và tiền điện tăng do dính trọn khung cao điểm EVN (`17:30–22:30`).

### 1.2. Kết quả rà soát hóa đơn & Popular Times
- **Hóa đơn / bill riêng của mPlaza:** **`0` chứng từ công khai online** (đã kiểm tra Google Search, `scribd.com`, `tiktok.com` và hơn 40 ảnh Google Maps; các bài nhắc "hóa đơn trên 100.000đ" chỉ là khuyến mãi tặng túi tote). Các HĐĐT công khai của cùng MST `0316718291` trong [03-source-register-and-evidence-audit.md](../03-source-register-and-evidence-audit.md) đều thuộc chi nhánh khác (Ngô Văn Năm `1C25MVN #10049`, Ngọc Hà `1C26MAR #2399`).
- **Google Maps Popular Times:** **Không hiển thị** biểu đồ `Popular times` / `Giờ cao điểm` cho mPlaza (`hasPopular: false`, chi nhánh mới có `73` đánh giá trong ~`7` tháng).
- **Tín hiệu định tính từ reviews Google Maps (`[T1]`):**
  - *Hien Anh Dao* (Local Guide): *"Quán cafe khá nhỏ trong toà nhà văn phòng nên **giờ trưa khá đông**, phù hợp mua mang đi"* (`Loud, but you can still talk`).
  - *Bùi Thị Lệ Thúy*: *"Dù **quán khá đông vào giờ cao điểm** nhưng phục vụ vẫn nhanh, chuyên nghiệp..."*
  - *Toan Nguyen* (Local Guide): *"Shop nhỏ, trang trí đẹp. **Xếp hàng lâu**"* (`Take out`, chờ `10–30 min`).
  - *Kien Quoc Bui* (Local Guide): *"small corner in mPlaza... **around 24 seats**... open bar... **La Marzocco**"*.
  - Ảnh bảng tại quầy tháng 05/2026 có thông điệp **`DON'T SKIP BREAKFAST Từ 7 AM - 11 AM`**.

### 1.3. Quan sát từ 7 ảnh thực tế Google Maps
- **Vị trí & bố cục:** Mặt bằng nằm bên trong hành lang tầng trệt (bảng **`EXIT`** mở ra sảnh trong nhà mPlaza), hình chữ nhật dài hẹp gồm 2 dải song song: 1 dải bàn tròn 2–3 ghế + ghế băng (banquette) cuối quán (`~24` chỗ), 1 dải quầy bar mở hình đảo + kệ hậu + phòng `STAFF ONLY` (chứa máy làm đá công nghiệp, tủ đồ NV, xô vệ sinh).
- **Ước lượng diện tích:** Ngang `~5,0–5,8 m` × sâu `~11–14 m` (gồm phòng `STAFF ONLY`) → **`~60–80 m²` `[T3: ước lượng thị giác từ ảnh]`** (mô hình chọn **`60 / 70 / 80 m²`**).
- **Số nhân viên nhìn thấy cùng lúc (đếm theo đồng phục áo trắng/tạp dề navy `EH` & áo đen `EV HA`):**
  - Ảnh giờ đông (khách xếp hàng, gần kín bàn): **`5–6` người** (`4` rõ đồng phục ở quầy/bưng khay + `1` nam áo đen `EV HA` + `1` người đeo kính đứng sát máy order).
  - Các ảnh giờ thường/vắng: **`1–3` người**. Nhận định hợp lý là **`2–3` người/ca thường**, chồng **`5–6` người** vào khung giao ca/cao điểm trưa.
- **Thiết bị thật thấy trên ảnh:** `1 × La Marzocco` đen nhám (`Florence`), `2 × Anfim Milano` trắng–đen (nhãn phễu *The Little Prince's Love* và *Fine Robusta Cư M'Gar*), `1 ×` máy xay single-dose nằm ngang, hệ **`4` vòi Cold Brew/Nitro kèm `4` màn hình số** (*Ethiopia*, *Fine Robusta*, *Kenya*, *Liberica*), tủ kính trưng bày bánh, boiler `95°C`, `2` ấm cổ ngỗng, bồn rửa + vòi nước lọc âm quầy, máy làm đá công nghiệp, tablet POS + máy quẹt/QR, camera gắn trần.
- **Giá bánh thật thấy trong tủ:** **`45k · 55k · 60k · 65k` (*Salt Croissant*) `· 70k · 75k` (*... & Cheese*)**. *(Thấy xấp bill nhiệt in logo `EVERY HALF` ở ảnh vòi tap nhưng lật ngược/gấp, không đọc được `Số HĐ`).*

### 1.4. Bối cảnh mật độ văn phòng & cạnh tranh quanh mPlaza (`~200–300 m` đi bộ)
> *Nguồn bất động sản/đối thủ từ tìm kiếm web `[T2]` — chưa mở trực tiếp từng trang gốc.*

- **Tháp văn phòng mPlaza Saigon (`39 Lê Duẩn`):** 21 tầng, NLA **`32.000–35.700 m²`** (*Savills / Cushman & Wakefield / JLL*), tỷ lệ lấp đầy hạng A TP.HCM **`83%–88%`** (*CBRE / Savills*), mật độ **`7–10 m²/người`** (*Maison Office*) → sức chứa ~`2.650–4.490` nhân sự đăng ký (**`~2.100–3.800` người đi làm thực tế/ngày** sau khi trừ vắng/hybrid `15%–20%`).
- **Khối khách sạn/căn hộ dịch vụ gắn liền:** **JW Marriott Hotel & Suites Saigon** (`305` phòng KS + `260` căn hộ dịch vụ = `565 keys`, `marriott.com`).
- **Tòa văn phòng lân cận (`~200–300 m` đi bộ):** Deutsches Haus (`33 Lê Duẩn`, `~30.000 m²` NLA), Friendship Tower (`31 Lê Duẩn`, `~13.700 m²` NLA), Diamond Plaza (`34 Lê Duẩn`, VP `~14.400–15.500 m²` NLA).
- **Cảnh báo chia khách nội bộ & cạnh tranh:**
  - **`Every Half Saigon Tower` (`29 Lê Duẩn`)** chỉ cách mPlaza **`~150–200 m`** → hút phần lớn khách phía đầu đường Lê Duẩn.
  - Cùng tầng trệt/khu mPlaza đã có **Starbucks**, **Phúc Long**, và **The Coffee Bean & Tea Leaf**.

---

## PHẦN 2: MENU BASELINE MỚI NHẤT *(ĐÃ KIỂM CHỨNG ĐỒNG GIÁ)*

Đối chiếu trực tiếp trên **`food.be.com.vn` (beFood)** giữa **4 chi nhánh** (**mPlaza**, **Thi Sách**, **Saigon Riverside**, **Sala**) xác nhận: **mọi món đồ uống và bánh ngọt đều đồng giá 100%, mPlaza không đắt hơn chi nhánh khác.** Riêng website **`everyhalf.vn`** chỉ bán online 27 sản phẩm CPG (không đăng menu đồ uống/bánh; `/menu` và `/page/espresso-bar` đang trống).

| Nhóm món | Tên món *(nguyên bản `beFood`)* | Giá 4 chi nhánh (`VNĐ`) |
| :--- | :--- | :---: |
| **Cà phê truyền thống** | Cà phê đen · Cà phê sữa | `50.000` |
| | Bạc xỉu | `60.000` |
| **Cà phê máy** | Americano | `60.000` |
| | Latte / Cappuccino / Cara-melting *(sữa tươi hoặc Oat Milk đồng giá)* | `70.000` |
| | Espresso tonic · Pumpkin latte (`Pumkin latte`) | `75.000` |
| **Cà phê sáng tạo** | Mango Pomegranate Cold Brew · Nitro coldbrew | `60.000` |
| | Nitro coldbrew tonic | `65.000` |
| | Coldbrew dark purple · Coldbrew citrus punch | `80.000` |
| | Coldbrew coconut blossom · Coldbrew golden berry | `85.000` |
| **Melon Collection** | Melon coffee latte · Fresh melon juice | `75.000` |
| | Forest green · Melon matcha latte | `85.000` |
| **Specialty Chocolate** | Specialty Chocolate (Hot / Cold) | `85.000` *(Riverside/Sala)* |
| **Trà – Sữa** | Oat milk | `45.000` |
| | Kombucha coffee tonic | `60.000` |
| | Pink guava / Mango nitro oolong tea | `65.000` |
| | Matcha / Houjicha / Genmaicha latte *(thường & Oat Milk)* · Osmanthus Matcha | `80.000` |
| | Mint specialty chocolate | `85.000` |
| **Thức uống trái cây** | Minty Watermelon Juice · Homemade ginger ale | `55.000` |
| | Coffee ginger ale | `60.000` |
| | Lovely lips | `75.000` |
| | Golden berry | `80.000` |
| | Golden osmanthus | `85.000` |
| **Bánh ngọt** | Lemon Cream Cruffin · Sausage Puff · Chocolate suisse | `60.000` |
| | Daily croissant | `65.000` |
| | Pain aux raisins | `70.000` |
| | Cream Cheese Garlic Bun *(không thấy list ở mPlaza)* | `55.000` *(Thi Sách)* |

*(Sản phẩm CPG đồng giá trên `everyhalf.vn/product`: Hạt rang VN 200g `150k–250k`, hạt ngoại `235k–420k`, Drip bag lẻ `15k–22k`, hộp 10 gói `185k`, combo 6 gói New Crop `130k`, merch `180k–1.180k`).*

---

## PHẦN 3: DỰ TOÁN CAPEX & KHẤU HAO (`D&A`) — `43` DÒNG (`1 item = 1 row`)

Chi tiết đầy đủ dạng CSV: [mplaza-capex.csv](./mplaza-capex.csv). *(Đơn vị: **Triệu VNĐ** | Chưa đọc được model in nhỏ trên máy nên chia 3 kịch bản Thấp / Cơ sở / Cao).*

### 3.1. Thiết bị quầy bar, kho phụ & công nghệ (Mục A)

| # | Hạng mục thiết bị | Thấp | **Cơ sở** | Cao | Bằng chứng & ghi chú `[T2]` |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | Máy pha espresso `La Marzocco` 2G *(đen nhám)* | `220,0` | **`310,0`** | `365,0` | `T1+T2` · *Linea Classic S* / *Linea PB* / *Linea PB X* |
| 2 | Máy xay espresso `Anfim Milano` #1 | `40,5` | **`49,0`** | `86,0` | `T1+T2` · *Luna* / *Pratica* / *SP II+* |
| 3 | Máy xay espresso `Anfim Milano` #2 | `40,5` | **`49,0`** | `86,0` | `T1+T2` · *Luna* / *Pratica* / *SP II+* |
| 4 | Máy xay single-dose nằm ngang | `19,0` | **`40,0`** | `45,0` | `T1+T2` · *Sculptor 078S* / *Mazzer Philos–Lagom P64* |
| 5 | Tủ mát giữ lạnh Kegerator *(âm quầy)* | `12,0` | **`17,0`** | `25,0` | `T1(hệ)+T2` · Giữ 4 keg ở 2–4°C |
| 6 | Bộ `4` keg inox 19L *(đựng Cold Brew)* | `4,0` | **`6,0`** | `9,0` | `T1(hệ)+T2` · `~1,0–2,25 tr`/keg |
| 7 | Bình khí Nitơ (`N2`) & van giảm áp đa cổng | `2,0` | **`3,0`** | `4,0` | `T1(hệ)+T2` · Đồng hồ chỉnh áp riêng từng vòi |
| 8 | Tháp & `4` vòi rót Cold Brew/Nitro inox 304 | `6,0` | **`14,0`** | `20,0` | `T1+T2` · Inox 304 chống ăn mòn axit cà phê |
| 9 | Bộ `4` màn hình hiển thị vị trên vòi tap | `6,0` | **`10,0`** | `12,0` | `T1+T2` · `~1,5–3,0 tr`/màn hình |
| 10 | Tủ kính trưng bày bánh ngọt `1,2 m` | `25,0` | **`32,0`** | `42,0` | `T1+T2` · *BigCool/Snow Village* → *TurboGold/Berjaya* |
| 11 | Máy làm đá công nghiệp *(phòng `STAFF ONLY`)* | `45,0` | **`70,0`** | `95,0` | `T1+T2` · *Hoshizaki/Scotsman* 50–120 kg/ngày |
| 12 | Bàn mát inox âm quầy #1 (`1,5–1,8 m`) | `26,0` | **`29,0`** | `39,0` | `T2` · *Berjaya* 1,5–1,8 m → *Hoshizaki* |
| 13 | Bàn mát inox âm quầy #2 (`1,5–1,8 m`) | `26,0` | **`29,0`** | `39,0` | `T2` · *Berjaya* 1,5–1,8 m → *Hoshizaki* |
| 14 | Máy đun nước nóng tự động `95°C` *(Water Boiler)* | `2,5` | **`4,5`** | `6,0` | `T1+T2` · *Unibar/Fest/công nghiệp* |
| 15 | Hệ lọc nước RO / Pentair Everpure | `3,5` | **`7,0`** | `12,0` | `T2` · *Pentair* `2,8–4,5tr` → *RO* `4,5–12tr` |
| 16 | Ấm đun cổ ngỗng #1 *(Hario Buono / Fellow Stagg)* | `1,0` | **`3,0`** | `5,0` | `T1+T2` · Bếp `0,9–1,25tr` → điện *EKG/Pro* `3,9–5,5tr` |
| 17 | Ấm đun cổ ngỗng #2 *(Hario Buono / Fellow Stagg)* | `1,0` | **`3,0`** | `5,0` | `T1+T2` · Bếp `0,9–1,25tr` → điện *EKG/Pro* `3,9–5,5tr` |
| 18 | Bồn rửa inox âm quầy *(trạm pour-over)* | `2,0` | **`2,5`** | `3,5` | `T1+T2` · Gia công inox 304 có khay thoát nước |
| 19 | Vòi nước lọc / rửa âm quầy | `1,0` | **`1,5`** | `2,5` | `T1+T2` · Vòi cổ ngỗng inox tại trạm bar |
| 20 | Cân điện tử pha chế #1 | `1,1` | **`2,0`** | `6,0` | `T2` · *Timemore* → *Hario/Brewista* → *Acaia* |
| 21 | Cân điện tử pha chế #2 | `1,1` | **`2,0`** | `6,0` | `T2` · *Timemore* → *Hario/Brewista* → *Acaia* |
| 22 | Phễu V60 & bình server thủy tinh *(pour-over)* | `1,5` | **`2,5`** | `4,0` | `T1+T2` · Thấy 3+ bộ trên kệ sau quầy |
| 23 | Dụng cụ barista espresso *(tamper, ca sữa, knock box)* | `3,0` | **`5,0`** | `8,0` | `T2+T3` · Phụ kiện quầy bar tiêu chuẩn |
| 24 | Máy tính tiền POS / iPad kèm giá đỡ quầy | `5,8` | **`7,5`** | `10,0` | `T1+T2` · *iPOS* `5,8–8,5tr` / *iPad* + stand |
| 25 | Máy in bill nhiệt khổ K80 *(LAN/USB)* | `1,0` | **`1,5`** | `1,8` | `T1(bill)+T2` · *iPOS iTP76/86*, *Xprinter* |
| 26 | Ngăn kéo đựng tiền thu ngân tự động | `0,8` | **`1,1`** | `1,4` | `T2` · *iCD-410* `0,8–1,4tr` |
| 27 | Máy quẹt thẻ / QR động / Soundbox | `0,3` | **`0,8`** | `1,5` | `T1+T2` · Soundbox `0,3–1tr` (mPOS NH ký quỹ riêng) |
| 28 | Hệ thống Camera an ninh | `3,0` | **`5,0`** | `8,0` | `T1(cam)+T3` · Thấy camera gắn trần ảnh 2 & 7 |
| 29 | Hệ thống Wifi doanh nghiệp *(Router / AP)* | `2,0` | **`3,0`** | `5,0` | `T2+T3` · Chịu tải khách & POS/App |
| 30 | Hệ thống loa & ampli nhạc nền | `3,0` | **`5,0`** | `8,0` | `T2+T3` · Loa âm trần / gắn tường |
| **↳** | **Tổng phụ A (Thiết bị)** | **`505,6`** | **`714,9`** | **`960,7`** | |

### 3.2. Thiết kế, thi công Grade A & nội thất rời (Mục B)

| # | Hạng mục xây dựng & nội thất *(`60 / 70 / 80 m²`)* | Thấp | **Cơ sở** | Cao |
| :---: | :--- | :---: | :---: | :---: |
| 31 | Thiết kế *(kiến trúc + 3D + bản vẽ MEP/PCCC)* | `0,0` | **`18,0`** | `32,0` |
| 32 | Thi công phần thô, sàn, tường ốp gỗ, vách `STAFF ONLY` | `120,0` | **`190,0`** | `275,0` |
| 33 | Trần thạch cao & dải đèn chữ L thiết kế riêng | `35,0` | **`55,0`** | `80,0` |
| 34 | Hệ quầy bar đảo inox xước & kệ trưng bày tường | `65,0` | **`95,0`** | `130,0` |
| 35 | Hệ thống điện 3 pha, tủ điện & đèn spotlight | `30,0` | **`45,0`** | `65,0` |
| 36 | Hệ thống cấp thoát nước & bẫy mỡ inox 304 | `20,0` | **`30,0`** | `45,0` |
| 37 | Hệ thống điều hòa *(HVAC / đấu nối Chiller–VRV)* | `25,0` | **`45,0`** | `70,0` |
| 38 | Hệ thống PCCC *(sprinkler, báo khói, chống cháy lan)* | `20,0` | **`35,0`** | `55,0` |
| 39 | Biển hiệu logo & nhận diện mặt tiền sảnh | `15,0` | **`30,0`** | `40,0` |
| 40 | Bàn tròn gỗ & ghế cong khung kim loại *(`~24` chỗ)* | `35,0` | **`50,0`** | `70,0` |
| 41 | Ghế băng dài *(banquette)* cuối quán | `15,0` | **`22,0`** | `32,0` |
| 42 | Decor *(khung tranh, cây xanh, đèn tường, rèm)* | `10,0` | **`15,0`** | `22,0` |
| 43 | Ly gốm/thủy tinh, khay bưng & kệ hàng merch ban đầu | `10,0` | **`18,0`** | `26,0` |
| **↳** | **Tổng phụ B (Thiết kế + Thi công + Nội thất)** | **`400,0`** | **`648,0`** | **`942,0`** |

### 3.3. Tổng CapEx, Đặt cọc & Khấu hao (`D&A`)

| Chỉ tiêu (Triệu VNĐ) | Thấp *(`60 m²`)* | **Cơ sở *(`70 m²`)* ** | Cao *(`80 m²`)* |
| :--- | :---: | :---: | :---: |
| Tổng phụ CapEx (`A + B`) | `905,6` | **`1.362,9`** | `1.902,7` |
| Dự phòng phát sinh thi công đêm/PCCC (`5%`) | `45,3` | **`68,1`** | `95,1` |
| **TỔNG CapEx ĐẦU TƯ BAN ĐẦU** | **`950,9`** | **`1.431,0`** | **`1.997,8`** |
| *Cọc `3` tháng (thuê + CAM, chưa VAT — ghi Tài sản dài hạn BS)* | *`235,5`* | *`330,7`* | *`499,9`* |
| **Tổng tiền mặt ban đầu (`CapEx + Cọc`)** | **`1.186,4`** | **`1.761,7`** | **`2.497,7`** |
| **Khấu hao / tháng (`D&A` — `60 / 48 / 36` tháng)** | **`15,8`** | **`29,8`** | **`55,5`** |

*(Độ nhạy khấu hao ở CapEx Cơ sở `1.431,0 tr`: thuê `36` tháng → `39,8 tr/tháng`; `48` tháng → **`29,8 tr/tháng`**; `60` tháng → `23,9 tr/tháng`.)*

---

## PHẦN 4: CHI PHÍ MẶT BẰNG (`RENT + CAM`) — `UNIT 10C`

Điều khoản khối đế thương mại mPlaza Saigon (Mapletree quản lý; nguồn tìm kiếm web `[T2]`: `joneslanglasalle.com.vn`, `savills.com.vn`, `cbrevietnam.com`, `officesaigon.vn`, `saigonoffice.com.vn`, `galaxyoffice.vn`, `seethespace.vn`):
- **Giá thuê cơ sở (Base Rent):** tham khảo từ **`45 USD/m²/tháng` trở lên** (giá chốt riêng từng lô là `Price on Application`, không công bố công khai).
- **Phí quản lý (CAM):** **`6,50 – 7,50 USD/m²/tháng`** (chuẩn LEED Platinum, chưa VAT).
- **Thuế VAT:** `10%` · **Kỳ hạn HĐ:** tối thiểu `2–3` năm (F&B thường `3–5` năm) · **Đặt cọc:** `3` tháng tiền thuê + CAM · **Thanh toán:** theo quý.

| Kịch bản | Diện tích | Thuê + CAM (`USD/m²`, chưa VAT) | **P&L chưa VAT (`Tr/tháng`)** | Dòng tiền gồm VAT `10%` (`Tr/tháng`) |
| :--- | :---: | :---: | :---: | :---: |
| **Thấp** | `60 m²` | `45 + 6,5 = 51,5` | **`78,5`** | `86,4` |
| **Cơ sở** | `70 m²` | `55 + 7,0 = 62,0` | **`110,2`** | `121,2` |
| **Cao** | `80 m²` | `75 + 7,0 = 82,0` | **`166,6`** | `183,3` |

*(Ghi chú: chênh `~0,1 tr` ở cột gồm VAT so với phép nhân trực tiếp chưa làm tròn `70 × 68,2 × 25.400 = 121,26 tr` là do làm tròn bước `Rent ex-VAT` về 1 số lẻ trong CSV).*

---

## PHẦN 5: BẢNG LƯƠNG `TOTAL LOADED LABOR` (`1 vị trí = 1 dòng`)

Chi tiết đầy đủ dạng CSV: [mplaza-labor.csv](./mplaza-labor.csv).
Khung vận hành: mở **`07:00–18:00`** (`~12h/ngày` tính cả mở/đóng, `30` ngày/tháng), **ca thường `2–3` người**, **đỉnh trưa/giao ca `5–6` người**. Hệ số Loaded cho Full-time = **BHXH/BHYT/BHTN DN `21,5%`** + **trích trước lương T13 `8,33%`** = **`1,2983×` (`~1,30×`)**.

| # | Vị trí & phân ca (Cơ sở) | Giờ/tháng | Lương Gross | BHXH DN (`21,5%`) | T13 (`8,33%`) | **Tổng Loaded** | Tầng bằng chứng (tách rõ!) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | Store Manager (SM) | `208` | `14,50` | `3,12` | `1,21` | **`18,83`** | **`[T2]` lương · `[T3]` định biên** *(tin tuyển ghi Thỏa thuận)* |
| 2 | Shift Supervisor (Giám sát ca) | `208` | `10,80` | `2,32` | `0,90` | **`14,02`** | **`[T2]` lương · `[T3]` định biên** *(tin tuyển ghi Thỏa thuận)* |
| 3 | Barista FT #1 *(sáng / mở cửa)* | `208` | `8,50` | `1,83` | `0,71` | **`11,04`** | **`[T1]` lương · `[T3]` định biên** *(repo S10: `7–10tr`; tin hiện tại `6–9tr`)* |
| 4 | Barista FT #2 *(trưa–chiều / đóng cửa)* | `208` | `8,50` | `1,83` | `0,71` | **`11,04`** | **`[T1]` lương · `[T3]` định biên** *(repo S10: `7–10tr`; tin hiện tại `6–9tr`)* |
| 5 | Barista PT #1 *(`07:30–11:30`)* | `130` | `3,90` | `0,00` | `0,00` | **`3,90`** | **`[T1]` đơn giá · `[T3]` giờ** *(`28–33k/h`, `viecoday`, `chotca`)* |
| 6 | Barista PT #2 *(`10:30–14:30`)* | `130` | `3,90` | `0,00` | `0,00` | **`3,90`** | **`[T1]` đơn giá · `[T3]` giờ** *(`28–33k/h`, `viecoday`, `chotca`)* |
| 7 | Barista PT #3 *(giao ca / bù nghỉ FT)* | `140` | `4,20` | `0,00` | `0,00` | **`4,20`** | **`[T1]` đơn giá · `[T3]` giờ** *(`28–33k/h`, `viecoday`, `chotca`)* |
| **↳** | **TỔNG CƠ SỞ** *(chưa gồm KPCĐ `2%`)* | **`1.232`** | **`54,30`** | **`9,09`** | **`3,52`** | **`66,92`** | *`41,1h/ngày`; cộng KPCĐ `2%` FT (`+0,85`) = `67,77 tr`* |

- **Kịch bản Thấp** (`1 SM 14,0 + 3 FT 8,5 + 250h PT = 1.082h` ≈ `36,1h/ngày`): **`58,78 tr/tháng`**.
- **Kịch bản Cao** (`1 SM 15,5 + 1 Sup 10,8 + 3 FT 8,5 + 500h PT = 1.540h` ≈ `51,3h/ngày`): **`82,25 tr/tháng`**.
- *Lưu ý trung thực:* chế độ BHXH, phép năm, lương T13, thưởng doanh thu và đơn giá PT/FT là `[T1]`; lương SM/Sup là `[T2]`; riêng định biên ca mPlaza là `[T3]`. Nếu công ty chỉ đóng BHXH trên lương cơ bản tách khỏi phụ cấp, số BHXH thực tế có thể thấp hơn chút.

---

## PHẦN 6: BẢNG `OpEx` (`1 khoản = 1 dòng`, CHƯA VAT)

Chi tiết đầy đủ dạng CSV: [mplaza-opex.csv](./mplaza-opex.csv). Không tính trùng Rent, Labor, bao bì/ly (trong COGS) và D&A.

### 6.1. Điện năng từng thiết bị *(biểu giá điện kinh doanh hạ áp EVN từ `01/11/2026`, chưa VAT 10%)*
- Bình thường (`06:00–17:30` & `22:30–24:00`; CN cả ngày): `3.089đ/kWh` · Thấp điểm (`00:00–06:00`): `1.880đ/kWh` · Cao điểm (`17:30–22:30` T2–T7): `5.313đ/kWh` (`evnspc.vn`, `luatvietnam.vn`, `vioit.org.vn`).
- **Nhờ đóng cửa `18:00`, quán né gần hết giờ cao điểm** — bình quân gia quyền ban ngày **`~3.177đ/kWh`**, lạnh `24/7` **`~3.188đ/kWh`**.

| Thiết bị | `kWh/ngày` *(Thấp / CS / Cao)* | Thấp | **Cơ sở** | Cao |
| :--- | :---: | :---: | :---: | :---: |
| Máy pha `La Marzocco 2G` (`4,6 kW`, ~`11,5h`) | `15 / 20 / 25` | `1,43` | **`1,91`** | `2,38` |
| `2× Anfim` + `1× Single-dose` | `0,4 / 0,7 / 1,0` | `0,04` | **`0,07`** | `0,10` |
| Tủ trưng bày bánh `1,2 m` (`24/7`) | `6 / 9 / 12` | `0,57` | **`0,86`** | `1,15` |
| Máy làm đá công nghiệp (`24/7`) | `3 / 4 / 5` | `0,29` | **`0,38`** | `0,48` |
| `2×` Bàn mát inox âm quầy (`24/7`) | `6 / 8 / 10` | `0,57` | **`0,77`** | `0,96` |
| Tủ Kegerator `4` keg (`24/7`) | `3 / 4 / 5` | `0,29` | **`0,38`** | `0,48` |
| Boiler nước nóng `95°C` (~`11h`) | `3 / 4,5 / 6` | `0,29` | **`0,43`** | `0,57` |
| Đèn trần L-shape + spotlight + `4` màn hình tap + POS/loa | `5 / 7 / 10` | `0,48` | **`0,67`** | `0,95` |
| **Tổng điện thiết bị & chiếu sáng** | **`1.242 / 1.716 / 2.220` kWh/tháng** | **`3,96`** | **`5,47`** | **`7,07`** |

### 6.2. Định phí OpEx (`19` dòng — Triệu VNĐ/tháng)

| # | Khoản mục | Thấp | **Cơ sở** | Cao | Căn cứ đơn giá `[T2]` |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | Tiền điện thiết bị & chiếu sáng | `3,96` | **`5,47`** | `7,07` | Bảng 6.1 (EVN `01/11/2026`) |
| 2 | Phụ phí điện lạnh / HVAC riêng *(ngoài CAM)* | `0,00` | **`0,95`** | `2,38` | `0 / 10 / 25 kWh/ngày` |
| 3 | Nước sạch + thoát nước thải (`SAWACO`) | `0,69` | **`0,97`** | `1,38` | `27.690đ/m³` chưa VAT × `25/35/50 m³` |
| 4 | Internet cáp quang doanh nghiệp | `0,35` | **`0,50`** | `0,80` | *Viettel PRO / FPT Biz* |
| 5 | Phần mềm bán hàng `iPOS FABi` | `0,20` | **`0,25`** | `0,35` | `200–350k/quán/tháng` |
| 6 | Thuê máy POS ngân hàng | `0,00` | **`0,15`** | `0,25` | `100–250k/tháng` (miễn nếu đủ doanh số thẻ) |
| 7 | Nạp khí Nitơ (`N2`) thực phẩm (`4` vòi) | `0,20` | **`0,40`** | `0,80` | `180–250k/10L` · `250–400k/40L` |
| 8 | Bột vệ sinh máy pha `Urnex Cafiza` & `Rinza` | `0,30` | **`0,55`** | `0,85` | *Cafiza* `210–350k`, *Rinza* `300–350k/L` |
| 9 | Nước rửa ly / hóa chất vệ sinh HoReCa | `0,30` | **`0,50`** | `0,80` | Can 3,6–5L + tẩy ố ly |
| 10 | Khăn giấy rút, cuộn lớn & khăn microfiber | `0,60` | **`1,00`** | `1,60` | *Roto/Posy/Pulppy* |
| 11 | Dịch vụ diệt côn trùng định kỳ (`<100 m²`) | `0,50` | **`0,70`** | `0,90` | `500–900k/lần/tháng` |
| 12 | Bảo trì định kỳ `La Marzocco`, `Anfim`, máy đá, bàn mát | `0,50` | **`1,00`** | `1,50` | Phân bổ từ gói `1,5–3tr/3–6 tháng` |
| 13 | Thay lõi lọc `Pentair Everpure` / RO | `0,30` | **`0,50`** | `0,80` | Lõi tinh `2,2–3,7tr/6–12th` + lõi thô |
| 14 | Bảo hiểm cháy nổ bắt buộc | `0,12` | **`0,19`** | `0,26` | `0,15%/năm` × `(CapEx + tồn kho)` ÷ `12` |
| 15 | Bảo hiểm trách nhiệm công cộng | `0,40` | **`0,70`** | `1,25` | Ước gói F&B hạng A `~5–15tr/năm` `[T3]` |
| 16 | Gửi xe máy NV tại **mPlaza** | `1,44` | **`1,92`** | `2,40` | **`480.000đ/xe/tháng`** × `3 / 4 / 5` xe |
| 17 | Rác thải & vật tư vệ sinh nhỏ | `0,30` | **`0,50`** | `0,80` | Ước `[T3]` |
| 18 | Marketing/sampling tại sảnh & đồng phục hao mòn | `1,00` | **`2,00`** | `4,00` | Tách khỏi MKT HQ `[T3]` |
| 19 | Dự phòng sửa chữa lặt vặt | `0,50` | **`1,00`** | `2,00` | Ước `[T3]` |
| **↳** | **TỔNG ĐỊNH PHÍ OpEx (chưa VAT)** | **`11,66`** | **`19,25`** | **`30,19`** | |

### 6.3. Biến phí OpEx (`3` dòng — `%` trên Net Sales)

| # | Khoản mục | Thấp | **Cơ sở** | Cao | Căn cứ `[T2+T3]` |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | Hoa hồng App giao hàng *(GrabFood `20–30%`, ShopeeFood `22–27%`, beFood `15–22%`)* | `2,20%` | **`4,80%`** | `8,10%` | Tỷ trọng App `10%×22%` / `20%×24%` / `30%×27%` |
| 2 | Phí quẹt thẻ / QR cổng thanh toán | `0,30%` | **`0,50%`** | `0,80%` | Napas `0,5–0,88%`, Visa/MC F&B `1,2–1,4%`, VietQR tĩnh `~0%` |
| 3 | Phí xuất HĐĐT `M-Invoice` | `0,26%` | **`0,26%`** | `0,26%` | `~250đ/HĐ` ÷ `Net AOV 96.000đ` |
| **↳** | **TỔNG BIẾN PHÍ OpEx (`% Net Sales`)** | **`2,76%`** | **`5,56%`** | **`9,16%`** | *(CTCP tự kê khai VAT, không bị khấu trừ hộ `4,5%`)* |

---

## PHẦN 7: BẢNG `% COGS` THEO MENU BASELINE `beFood` (`30` DÒNG, `1 món = 1 dòng`)

Chi tiết đầy đủ dạng CSV: [mplaza-cogs-menu.csv](./mplaza-cogs-menu.csv).
Công thức: `Net = Gross ÷ 1,08 × 0,96`. Đơn giá sỉ `[T2]` từ [02-bottom-up-workings-and-assumptions.md](../02-bottom-up-workings-and-assumptions.md).

| # | Nhóm | Tên món (`beFood`) | Gross | Net | COGS (`đ`) | `COGS %` | Mix `%` `[T3]` | Đóng góp |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | CP Truyền thống | Cà phê đen | `50.000` | `44.444` | `6.500` | `14,6%` | `4,0%` | `0,59%` |
| 2 | CP Truyền thống | Cà phê sữa | `50.000` | `44.444` | `8.800` | `19,8%` | `11,0%` | `2,18%` |
| 3 | CP Truyền thống | Bạc xỉu | `60.000` | `53.333` | `10.800` | `20,2%` | `5,0%` | `1,01%` |
| 4 | Cà phê máy | Americano | `60.000` | `53.333` | `7.500` | `14,1%` | `10,0%` | `1,41%` |
| 5 | Cà phê máy | Latte *(sữa tươi Meiji)* | `70.000` | `62.222` | `17.200` | `27,6%` | `10,0%` | `2,76%` |
| 6 | Cà phê máy | Latte oat milk *(Oatside)* | `70.000` | `62.222` | `13.700` | `22,0%` | `8,0%` | `1,76%` |
| 7 | Cà phê máy | Cappuccino *(TB sữa/Oat)* | `70.000` | `62.222` | `15.800` | `25,4%` | `4,0%` | `1,02%` |
| 8 | Cà phê máy | Cara-melting *(TB sữa/Oat)* | `70.000` | `62.222` | `17.300` | `27,8%` | `4,0%` | `1,11%` |
| 9 | Cà phê máy | Espresso tonic | `75.000` | `66.667` | `14.500` | `21,8%` | `2,0%` | `0,44%` |
| 10 | CP Sáng tạo | Nitro coldbrew | `60.000` | `53.333` | `9.500` | `17,8%` | `4,0%` | `0,71%` |
| 11 | CP Sáng tạo | Coldbrew dark purple | `80.000` | `71.111` | `20.000` | `28,1%` | `1,5%` | `0,42%` |
| 12 | CP Sáng tạo | Coldbrew citrus punch | `80.000` | `71.111` | `20.000` | `28,1%` | `1,5%` | `0,42%` |
| 13 | CP Sáng tạo | Coldbrew coconut blossom | `85.000` | `75.556` | `22.500` | `29,8%` | `1,5%` | `0,45%` |
| 14 | CP Sáng tạo | Coldbrew golden berry | `85.000` | `75.556` | `22.500` | `29,8%` | `1,5%` | `0,45%` |
| 15 | Melon | Melon matcha latte | `85.000` | `75.556` | `22.000` | `29,1%` | `2,0%` | `0,58%` |
| 16 | Chocolate | Specialty Chocolate (Cold) | `85.000` | `75.556` | `23.500` | `31,1%` | `2,0%` | `0,62%` |
| 17 | Trà – Sữa | Pink guava nitro oolong tea | `65.000` | `57.778` | `15.500` | `26,8%` | `2,5%` | `0,67%` |
| 18 | Trà – Sữa | Mango nitro oolong tea | `65.000` | `57.778` | `15.500` | `26,8%` | `1,5%` | `0,40%` |
| 19 | Trà – Sữa | Matcha latte *(sữa tươi Meiji)* | `80.000` | `71.111` | `18.200` | `25,6%` | `5,0%` | `1,28%` |
| 20 | Trà – Sữa | Matcha latte oat milk *(Oatside)* | `80.000` | `71.111` | `14.700` | `20,7%` | `2,5%` | `0,52%` |
| 21 | Trà – Sữa | Houjicha latte oat milk *(Oatside)* | `80.000` | `71.111` | `14.700` | `20,7%` | `1,5%` | `0,31%` |
| 22 | Trà – Sữa | Genmaicha latte *(TB sữa/Oat)* | `80.000` | `71.111` | `16.800` | `23,6%` | `2,0%` | `0,47%` |
| 23 | Trái cây | Homemade ginger ale | `55.000` | `48.889` | `12.500` | `25,6%` | `1,0%` | `0,26%` |
| 24 | Trái cây | Minty Watermelon Juice | `55.000` | `48.889` | `12.500` | `25,6%` | `1,0%` | `0,26%` |
| 25 | Trái cây | Golden berry | `80.000` | `71.111` | `21.000` | `29,5%` | `1,0%` | `0,30%` |
| 26 | Bánh ngọt | Sausage Puff | `60.000` | `53.333` | `24.000` | `45,0%` | `1,5%` | `0,68%` |
| 27 | Bánh ngọt | Lemon Cream Cruffin | `60.000` | `53.333` | `24.000` | `45,0%` | `1,5%` | `0,68%` |
| 28 | Bánh ngọt | Chocolate suisse | `60.000` | `53.333` | `24.000` | `45,0%` | `1,0%` | `0,45%` |
| 29 | Bánh ngọt | Daily croissant | `65.000` | `57.778` | `24.500` | `42,4%` | `4,0%` | `1,70%` |
| 30 | Bánh ngọt | Pain aux raisins | `70.000` | `62.222` | `26.000` | `41,8%` | `2,0%` | `0,84%` |
| **↳** | **Tổng** | **COGS Lý thuyết** *(cộng làm tròn `24,75%`)* | *TB `66.650`* | *TB `59.244`* | — | — | **`100,0%`** | **`24,72%`** |
| **↳** | **Hao hụt** | Xả cối, sữa hết hạn, hủy món, đồ uống ca NV | — | — | — | — | — | **`+3,94%`** |
| **↳** | **CHỐT** | **Actual COGS % (Cơ sở)** *(Thấp `27,16%` / Cao `30,16%`)* | — | — | — | — | — | **`28,66%`** |

*(Kiểm chứng chéo `Net AOV`: với giá TB `66.650đ` Gross / `59.244đ` Net mỗi món, `~1,62–1,65 món/bill` cho ra **`Net AOV ≈ 96.000–97.800đ`** — khớp mốc `96.000đ`.)*

---

## PHẦN 8: ĐIỂM HÒA VỐN, MA TRẬN ĐỘ NHẠY & PAYBACK CAPEX

### 8.1. Tổng hợp Điểm hòa vốn (`P&L chuẩn chưa VAT`)
Chi tiết đầy đủ dạng CSV: [mplaza-pnl-breakeven.csv](./mplaza-pnl-breakeven.csv).

- **Thấp (`60 m²`):** `EBITDA = 0` = **`212,5 tr`** · `EBIT = 0` = **`235,1 tr` Net** (`~264,5 tr` Gross) · Mục tiêu `15%` EBIT = **`299,1 tr` Net**
- **Cơ sở (`70 m²`):** `EBITDA = 0` = **`298,5 tr`** · `EBIT = 0` = **`343,8 tr` Net** (`~386,8 tr` Gross; *nếu tính dòng tiền gồm VAT 10% tiền thuê thì cần `360,6 tr` Net*) · Mục tiêu `15%` EBIT = **`445,4 tr` Net**
- **Cao (`80 m²`):** `EBITDA = 0` = **`459,9 tr`** · `EBIT = 0` = **`551,3 tr` Net** (`~620,2 tr` Gross) · Mục tiêu `15%` EBIT = **`732,4 tr` Net**

### 8.2. Ma trận Độ nhạy (`30` ngày/tháng, `Net AOV = 96.000đ`)

| Bill / ngày | Net Sales (`Tr/tháng`) | **Thấp (`60 m²`)**<br>*Store EBIT (%)* | **Cơ sở (`70 m²`)**<br>*Store EBIT (%)* | **Cơ sở**<br>*Store EBITDA* | **Cơ sở**<br>*Payback CapEx* | **Cao (`80 m²`)**<br>*Store EBIT (%)* |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`90`** | `259,2` | `+16,9` (`+6,5%`) | `-55,7` (`-21,5%`) | `-25,9` | *Âm* | `-177,3` (`-68,4%`) |
| **`110`** | `316,8` | `+57,3` (`+18,1%`) | `-17,8` (`-5,6%`) | `+12,0` | `119,0 th` | `-142,3` (`-44,9%`) |
| **`119`** *(Hòa vốn CS)* | `342,7` | `+75,4` (`+22,0%`) | **`-0,7` (`-0,2%`)** | `+29,1` | `49,2 th` | `-126,6` (`-36,9%`) |
| **`128`** *(~V1 `370 tr`)* | `368,6` | `+93,6` (`+25,4%`) | **`+16,3` (`+4,4%`)** | `+46,1` | `31,0 th` | `-110,8` (`-30,1%`) |
| **`140`** | `403,2` | `+117,8` (`+29,2%`) | `+39,1` (`+9,7%`) | `+68,9` | `20,8 th` | `-89,9` (`-22,3%`) |
| **`155`** *(~DSG `15%`)* | `446,4` | `+148,1` (`+33,2%`) | **`+67,5` (`+15,1%`)** | `+97,3` | **`14,7 th`** | `-63,7` (`-14,3%`) |
| **`175`** | `504,0` | `+188,5` (`+37,4%`) | `+105,4` (`+20,9%`) | `+135,2` | `10,6 th` | `-28,7` (`-5,7%`) |
| **`200`** | `576,0` | `+238,9` (`+41,5%`) | `+152,7` (`+26,5%`) | `+182,5` | `7,8 th` | `+15,0` (`+2,6%`) |

*(Ngưỡng **Payback = `CapEx ÷ Store EBITDA`**, với CapEx Cơ sở `1.431,0 tr`.)*

---

## PHẦN 9: SỔ NGUỒN & CHECKLIST KIỂM CHỨNG THỰC ĐỊA (`15` PHÚT)

### 9.1. Phân loại nguồn
- **Truy cập trực tiếp trong phiên (`BROWSER_HOST_FACTS`):** `google.com` (Google Maps hồ sơ, giờ mở cửa, 73 reviews, ảnh menu), `everyhalf.vn` (`/location`, `/en/location`, `/page/store`, `/product`), `food.be.com.vn` (beFood đối chiếu giá 4 chi nhánh), `coffeemenuz.com`.
- **Ảnh do người dùng cung cấp (7 ảnh Google Maps):** xác nhận thiết bị (`La Marzocco`, `2× Anfim Milano`, `single-dose`, `4` vòi tap, tủ bánh, máy làm đá), giá bánh `45k–75k`, số nhân sự `5–6` người lúc đông / `1–3` người giờ thường, bố cục `~24` chỗ + `STAFF ONLY`.
- **Tham khảo qua tìm kiếm web (`[T2]` — chưa mở trực tiếp từng domain):** JLL / Savills / CBRE / Cushman & Wakefield / Office Saigon / Saigon Office / Galaxy Office / SeeTheSpace / Maison Office (thông số tòa nhà mPlaza, giá thuê, CAM, phí gửi xe `480k/xe`); EVN / `evnspc.vn` / `luatvietnam.vn` / `vioit.org.vn` (biểu điện `01/11/2026`); `sawaco.com.vn`; Viettel / FPT / VNPT; `ipos.vn` / `posapp.vn` / `heypeko.com` / `delfi.com.vn` / `loopin.one` / `sapo.vn`; `lamarzoccovietnam.com` / `kiennambarista.com` / `phadincoffee.com` / `baristashop.com.vn` / `vietblend.vn` / `homebarista.vn` / `ditek.vn` / `ducminhhoreca.com` / `kegoutlet.com` / `dienmaybigstar.com` / `meta.vn` / `beptoancau.com` / `thienbinhgroup.com` / `anybuy.vn` / `tanlocphat.vn` / `karofivietnam.vn` / `icup.vn` / `fellow.vn` / `sieuthicafe.vn` / `thegioisonsi.com` / `dedcor.vn` / `vsggas.vn` / `khitinhkhiet24h.com` / `cubes-asia.com` / `vinbarista.com` / `khutrungtoancau.vn` / `cleanwatersolutions.vn` / `newtec.vn` / `azbaohiem.com`; tuyển dụng (`viecoday.com`, `chotca.com`, `vieclam24h.vn`, `jobsgo.vn`, `careerviet.vn`, `hoteljob.vn`, `indeed.com`).
- **Tài liệu nội bộ repo:** [01-monthly-financial-statements.md](../01-monthly-financial-statements.md), [02-bottom-up-workings-and-assumptions.md](../02-bottom-up-workings-and-assumptions.md), [03-source-register-and-evidence-audit.md](../03-source-register-and-evidence-audit.md), [stage2-demand.json](../contracts/stage2-demand.json).

### 9.2. Checklist 3 việc nhỏ nhất để khóa nốt các biến `[T3]`
1. **Gọi `0838 999 057`:** chốt giờ mở–đóng T2–T6 và T7–CN (**`18:00`** hay **`21:30`**) → khóa số ngày/tháng, ca tối và khung giá điện cao điểm.
2. **Mua `1` ly lúc `~17:45` ngày thường** (và 1 lần cuối tuần nếu quán mở): đọc 4 số cuối **`Số HĐ`** (`DDxxxx`) trên bill nhiệt `iPOS.vn` → so thẳng với mốc hòa vốn **`119–138 bill/ngày`** và mốc **`155 bill/ngày`** (`15%` EBIT).
3. **Quan sát nhanh lúc nhận nước:** đếm gạch sàn để chốt `m²` thật của `Unit 10C`, nhìn model trên mặt trước `La Marzocco` & `Anfim`, và đếm số barista mặc đồng phục trong ca.
