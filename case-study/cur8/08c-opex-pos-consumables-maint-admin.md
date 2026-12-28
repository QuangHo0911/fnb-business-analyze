# Chi Phí Vận Hành Bổ Sung (OpEx v2): POS, Vật Tư Tiêu Hao, Bảo Trì & Hành Chính/Pháp Lý — CUR8 Saigon

**Ngày tổng hợp:** 28/12/2026  
**Địa điểm & quy mô áp dụng:** 49 Phó Đức Chính, Phường Bến Thành *(cũ: Nguyễn Thái Bình)*, Quận 1, TP.HCM · ~`26` ngày mở cửa/tháng (đóng cửa Thứ 2) · 4 mặt bằng (`220,48 m²` sàn chính; `T1 + T2 = 137,44 m²` khu khai thác café-bar & Sound Lab theo [`49-pho-duc-chinh-ho-so-dan-chung.md`](file:///Users/apple/business-simulation/mat-bang-cho-thue/phuong-ben-thanh/49-pho-duc-chinh-ho-so-dan-chung.md)).  
**Phạm vi tài liệu:** Chỉ tính các khoản **OpEx tiền mặt/phân bổ hàng tháng đang còn thiếu** ngoài quỹ cố định người dùng đã cung cấp (`101,10 tr/tháng`). **KHÔNG bao gồm:** D&A (thuộc `08a`), lương nhân sự & cát-xê DJ/Live Band (thuộc `08b`), nguyên vật liệu COGS (thuộc `07`/`08d`), và `2% Service Charge`.

> **Quy ước tầng bằng chứng:**
> - **`[T1: Live Price]`**: Giá niêm yết kiểm tra trực tiếp HTTP `200` ngày `28/12/2026` trên website chính thức của nhà cung cấp/văn bản pháp luật.
> - **`[T2: Proxy]`**: Mức giá thị trường/tư vấn/snippet tìm kiếm Việt Nam & quốc tế (`2025–2026`) chưa mở trực tiếp trang con đặt hàng.
> - **`[T3: Assumption]`**: Định lượng tiêu thụ, chu kỳ bảo trì, cơ cấu thanh toán thẻ/QR giả định cho mô hình Low / Base / High (cần đối chiếu hóa đơn thật khi Channel Check).

---

## 1. Tóm Tắt Tổng Hợp OpEx v2 (VNĐ/tháng & triệu đ/tháng)

| Nhóm chi phí | Low *(đ/tháng)* | Base *(đ/tháng)* | High *(đ/tháng)* | Tỷ trọng ở Base *(trên OpEx mới)* |
| :--- | :---: | :---: | :---: | :---: |
| **A. Phần mềm POS & Hóa đơn điện tử** *(không gồm phí thẻ %)* | `650.389` | **`1.068.444`** | `1.768.444` | `7,1%` |
| **B. Vật tư tiêu hao hàng ngày & Đá viên bổ sung** *(đã trừ phần đá trong COGS)* | `3.774.500` | **`6.898.500`** | `11.145.400` | `45,9%` |
| **C. Bảo trì định kỳ** *(Technics, Hi-Fi, Bezzera, 7 dàn lạnh + 6 cục nóng)* | `1.109.444` | **`2.316.667`** | `4.196.667` | `15,4%` |
| **D. Hành chính & Pháp lý** *(kế toán, PCCC, rượu, ATTP, VCPMC)* | `2.367.941` | **`4.741.852`** | `8.435.338` | `31,6%` |
| **Cộng OpEx mới phát sinh (`A+B+C+D`)** | **`7.902.275`** (`7,90 tr`) | **`15.025.463`** (`15,03 tr`) | **`25.545.849`** (`25,55 tr`) | **`100,0%`** |
| **Cộng chi cố định tiền mặt có sẵn** *(Mặt bằng `75M` + Điện `5M` + Nước `0,5M` + Rác `0,2M` + Mạng `0,4M` + MKT `20M`)* | `101.100.000` (`101,10 tr`) | `101.100.000` (`101,10 tr`) | `101.100.000` (`101,10 tr`) | — |
| **TỔNG OpEx tiền mặt/tháng** *(chưa D&A, Lương, DJ/Band, biến phí)* | **`109.002.275`** (`109,00 tr`) | **`116.125.463`** (`116,13 tr`) | **`126.645.849`** (`126,65 tr`) | — |

**Biến phí thanh toán không tiền mặt (KHÔNG cộng vào OpEx cố định trên):**
- **Phí quẹt thẻ / QR (tính trên Tổng Net Sales):** Low **`0,38%`** · Base **`0,87%`** · High **`1,48%`** *(xem bảng tách tỷ trọng thẻ/QR/tiền mặt ở Mục 2.3)*.
- **Nếu bỏ bao bì take-away sáng** *(dòng riêng `117k / 299k / 754k`)*: OpEx mới còn `7,79 / 14,73 / 24,79 tr/tháng`, tổng OpEx tiền mặt còn `108,89 / 115,83 / 125,89 tr/tháng`.

> **Lưu ý số học:** Tổng các dòng đã làm tròn tới đơn vị `đồng` chênh không quá `2 đ` so với cộng trực tiếp số thực (do chia `12` hoặc `36` tháng). Toàn bộ phép cộng kiểm chứng bằng Python ngày `28/12/2026`.

---

## 2. Nhóm A — Phần Mềm POS (`MISA CukCuk`), Hóa Đơn Điện Tử & Phí Quẹt Thẻ

### 2.1. Bảng giá niêm yết `MISA CukCuk` (xác minh trực tiếp `28/12/2026`)
Nguồn: [`https://www.cukcuk.vn/bang-gia/`](https://www.cukcuk.vn/bang-gia/) **`[T1: Live Price]`**

| Gói dịch vụ | Giá/tháng | Giá/năm | Phạm vi chính & tính năng phù hợp CUR8 |
| :--- | :---: | :---: | :--- |
| **Starter** *(cũ, không còn trên bảng giá 3 gói live)* | `~99.000 đ` | `~1.188.000 đ` | 01 người dùng, chỉ hợp quán rất nhỏ `[T2: Proxy]`; **không đủ** cho CUR8 11 nhân sự đa tầng. |
| **Standard** | **`199.000 đ`** | `2.388.000 đ` | Đầy đủ bán hàng, order tại bàn, két tiền, thực đơn, nhân viên, khuyến mãi; `12` báo cáo + `11` biểu đồ; **không giới hạn thiết bị/tài khoản**. |
| **Professional** *(khuyến nghị Base)* | **`299.000 đ`** | `3.588.000 đ` | Toàn bộ Standard + **Thu-Chi, Mua hàng, Kho/định lượng, Công nợ**; `48` báo cáo + `13` biểu đồ. Phù hợp mô hình doanh nghiệp café + cocktail + kho rượu. |
| **Enterprise** | **`499.000 đ`** | `5.988.000 đ` | Toàn bộ Professional + **MISA Lomas** (CRM, tích điểm, voucher, CSKH tự động). |
| **CukCuk Web (tùy chọn)** | `125.000 đ` *(quy đổi)* | `1.500.000 đ` | Website đặt món online liên thông POS *(CUR8 đã có `cur8sgn.com` + Eventbrite nên chỉ để ở High)*. |
| **Phí khởi tạo tên miền (`*.cukcuk.vn`)** | **`0 đ`** | `0 đ` | FAQ trực tiếp trên `cukcuk.vn/bang-gia/` nêu rõ: ***"Hiện tại MISA CukCuk đã bỏ phí khởi tạo."*** *(Các tài liệu cũ ghi `1.500.000 đ` đã lỗi thời.)* |
| **App order cầm tay / KDS bếp-bar / thêm thiết bị** | **`0 đ`** | `0 đ` | Không thu phí thuê bao theo đầu máy ở cả 3 gói Standard / Pro / Enterprise *(phần cứng POS thuộc `08a` CapEx)*. |

### 2.2. Hóa đơn điện tử khởi tạo từ máy tính tiền (`MISA meInvoice` — theo Nghị định `70/2025/NĐ-CP`)
Theo **Nghị định `70/2025/NĐ-CP`** (ban hành `20/03/2025`, hiệu lực từ **`01/06/2025`**), cơ sở F&B bán lẻ trực tiếp (bao gồm hộ/DN có doanh thu >= `1 tỷ/năm` hoặc dùng máy tính tiền) phải xuất hóa đơn điện tử khởi tạo từ máy tính tiền kết nối cơ quan thuế.  
Nguồn giá live: [`https://www.meinvoice.vn/bao-gia/`](https://www.meinvoice.vn/bao-gia/) **`[T1: Live Price]`**

- Các gói xác minh trực tiếp trên trang: `MEIR-300` (`450.000 đ`, `1.500 đ/HĐ`) · `MEIR-500` (`650.000 đ`, `1.300 đ/HĐ`) · `MEIR-1.000` (`1.050.000 đ`, `1.050 đ/HĐ`) · `MEIR-2.000` (`1.550.000 đ`, `775 đ/HĐ`) · **`MEIR-5.000` (`3.150.000 đ`, `630 đ/HĐ`)** · **`MEIR-10.000` (`5.250.000 đ`, `525 đ/HĐ`)** · `MEIR-100.000` (`30.000.000 đ`, `300 đ/HĐ`).
- **Phí khởi tạo phần mềm (1 lần):** Doanh nghiệp **`1.000.000 đ`** (`[T1: Live Price]`, phân bổ 36 tháng = `27.778 đ/tháng`); Hộ kinh doanh `500.000 đ` (`[T2: Proxy]`, `13.889 đ/tháng`).
- **Phí dịch vụ duy trì hàng năm (DN):** `~500.000 đ/năm` = `41.667 đ/tháng` (`[T2: Proxy]` từ snippet MISA; trang live xác nhận có mục *"Dịch vụ duy trì hàng năm"*).
- **Quy mô xuất HĐ giả định theo lưu lượng khách (`~30–65 bill/ngày × 26 ngày = ~800–1.700 bill/tháng`):**
  - Low (`~833 bill/tháng`): `1 × MEIR-10.000 / năm` = `5.250.000 ÷ 12 = 437.500 đ/tháng`.
  - Base (`~1.250 bill/tháng`): `(MEIR-10.000 + MEIR-5.000) / năm` = `8.400.000 ÷ 12 = 700.000 đ/tháng`.
  - High (`~1.667 bill/tháng`): `2 × MEIR-10.000 / năm` = `10.500.000 ÷ 12 = 875.000 đ/tháng`.

### 2.3. Chi tiết Nhóm A (cố định hàng tháng)

| Khoản mục | Low | Base | High | Tầng |
| :--- | :---: | :---: | :---: | :---: |
| MISA CukCuk (Standard / Professional / Enterprise) | `199.000` | `299.000` | `499.000` | `[T1]` |
| CukCuk Web add-on (`1.500.000 đ/năm`) | `0` | `0` | `125.000` | `[T1]` |
| Gói HĐĐT máy tính tiền `meInvoice` (NĐ 70/2025) | `437.500` | `700.000` | `875.000` | `[T1]`/`[T3]` |
| Phí khởi tạo `meInvoice` (phân bổ 36 tháng) | `13.889` | `27.778` | `27.778` | `[T1]`/`[T2]` |
| Phí duy trì `meInvoice` hàng năm (`500k/năm`, DN) | `0` | `41.667` | `41.667` | `[T2]` |
| Phí thuê máy quẹt thẻ POS ngân hàng *(thường miễn nếu doanh số thẻ ≥ `15–20 tr/tháng`)* | `0` | `0` | `200.000` | `[T2]` |
| **Cộng Nhóm A (VNĐ/tháng)** | **`650.389`** | **`1.068.444`** | **`1.768.444`** | — |

### 2.4. Biến phí thanh toán Thẻ / QR / VNPay (`[T2: Proxy]` — dùng riêng trong mô hình Hòa vốn)
Nguồn tham chiếu: [`vietabank.com.vn`](https://www.vietabank.com.vn/), [`namabank.com.vn`](https://www.namabank.com.vn/) *(HTTP `200`; biểu phí MDR cụ thể rút từ snippet ngân hàng/trung gian thanh toán 2025–2026)*.
- **VietQR / Chuyển khoản trực tiếp:** `0%`. **VNPAY-QR:** `~0,5%` nội địa, `~0,7%` nguồn quốc tế.
- **Thẻ ATM nội địa:** `0,5% – 1,1%` · **Thẻ tín dụng nội địa:** `1,1% – 1,3%`.
- **Thẻ quốc tế (Visa/Mastercard/JCB) phát hành tại VN:** `1,2% – 2,4%` · **Phát hành nước ngoài (khách du lịch/expat):** `2,8% – 3,5%`.

| Kịch bản | Cơ cấu Thẻ / QR / Tiền mặt `[T3]` | MDR thẻ TB | Phí QR TB | **% Biến phí trên Tổng Net Sales** |
| :--- | :---: | :---: | :---: | :---: |
| **Low** | `25%` / `55%` / `20%` | `1,5%` | `0,00%` | **`0,38%`** (`0,375%`) |
| **Base** | `40%` / `45%` / `15%` | `2,0%` | `0,15%` | **`0,87%`** (`0,868%`) |
| **High** | `55%` / `35%` / `10%` | `2,5%` | `0,30%` | **`1,48%`** (`1,480%`) |

*Ghi chú áp dụng:* Do CUR8 có tệp khách quốc tế/expat cao (5/5 review Google Maps công khai viết tiếng Anh), **Base `0,87%`** (tương đương ~`2,0%` trên `40%` bill thẻ + nhẹ phí QR động) hợp lý hơn mức `0%`. Trường hợp giả định khách trả toàn bộ thẻ ngoại quốc (`60% × 3,0%`), biên độ xấu nhất khoảng `1,8%` tổng doanh thu thuần.

---

## 3. Nhóm B — Vật Tư Tiêu Hao Hàng Ngày & Đá Viên Khu Vực Quận 1

### 3.1. Nhà cung cấp đá viên giao tận nơi quanh Phó Đức Chính / Quận 1 (`[T1]`/`[T2]`)
| Nhà cung cấp | Địa chỉ & khoảng cách tới 49 Phó Đức Chính | Quy cách & Giá tham khảo | Nguồn |
| :--- | :--- | :--- | :--- |
| **Nước Đá Ngọc Oanh (CN Q.1)** | 32 Ký Con, P. Nguyễn Thái Bình cũ (Bến Thành), Q.1 *(~`0,4 km`, sát góc phố)* | Bao `20 kg` PE kín (nước RO); sỉ định kỳ `~20.000–25.000 đ/bao`; hỗ trợ mượn thùng giữ lạnh | [`nuocdangocoanh.com`](https://nuocdangocoanh.com/) `[T1]` + `maylamdatev.com` `[T2]` |
| **Nước Đá Sài Gòn** | 26 Lý Tự Trọng, P. Bến Thành, Q.1 *(~`1,0 km`)* | Bao `20 kg`; sỉ từ `5–10 bao/ngày`: `~20.000–30.000 đ/bao` | [`maylamdatev.com`](https://maylamdatev.com/) `[T2]` |
| **Nước Đá Hồng Phúc (HP ICE)** | 596 Võ Văn Kiệt, Q.1 *(~`1,5 km`, hotline `1900 5555 25`)* | Đạt chuẩn ISO `9001:2015` / QCVN `10:2011/BYT`, có cả đá cắt vuông cocktail; đại lý lẻ `~30.000 đ/bao 20 kg` | [`nuocdahongphuc.com`](https://www.nuocdahongphuc.com/) `[T1]` + `maylamdatev.com` `[T2]` |
| **Mặt bằng chung TP.HCM (nước đá tinh khiết)** | Giao tận nơi nội thành | Lẻ (1–4 bao): `30.000–45.000 đ/bao 20 kg` · Sỉ (`5–10+ bao/ngày`): **`20.000–30.000 đ/bao 20 kg`** (`1.000–1.500 đ/kg`) | [`xuongnuocda.com`](https://xuongnuocda.com/) `[T2]` |

### 3.2. Đối soát chống đếm trùng Đá Viên giữa COGS (`07`/`08d`) và OpEx (`08c`)
File [`07-full-menu-recipe-cogs-and-mix.md`](./07-full-menu-recipe-cogs-and-mix.md) **ĐÃ tính `100–250 g` đá/ly (60/107 SKU) và `1 kg` đá/Bottle Service** vào **COGS** (`1.500 đ/kg` đá bi, `2.000 đ/kg` đá bar vuông). Tuy nhiên thực tế quán bar Q.1 còn tiêu thụ **đá ướp xô rượu/vang/bia (`ice bucket`), đá lắc đổ bỏ và hao hụt tan chảy (`25–40%` trong thùng giữ nhiệt)**. Để **KHÔNG đếm trùng**:

| Chỉ tiêu đá viên (`26` ngày mở/tháng) | Low | Base | High | Ghi chú |
| :--- | :---: | :---: | :---: | :--- |
| Tổng đá giao thực tế *(bao `20 kg`)* | `78,0 bao` (`3 bao/ng`) | `117,0 bao` (`4,5 bao/ng`) | `182,0 bao` (`7 bao/ng`) | `1.560 / 2.340 / 3.640 kg/tháng` `[T3]` |
| Đơn giá sỉ `20 kg` + phụ phí đá vuông bar | `25.000 đ/bao` | `25.000 đ/bao` + `250k` | `22.000 đ/bao` + `450k` | Đá khối cắt `4×4/5×5` không niêm yết public |
| **Tổng hóa đơn đá ước tính (Gross)** | `1.950.000 đ` | `3.175.000 đ` | `4.454.000 đ` | — |
| *Trừ:* Đá pha chế **ĐÃ nằm trong COGS** *(`45/60/80` ly đá/ngày × `0,20 kg` × `26` ngày)* | `-11,70 bao` (`-292.500 đ`) | `-15,60 bao` (`-390.000 đ`) | `-20,80 bao` (`-457.600 đ`) | Quy theo giá sỉ thực `25k/25k/22k` |
| **Đá đưa vào OpEx (hao hụt / xô ướp / vệ sinh)** | **`1.657.500 đ`** | **`2.785.000 đ`** | **`3.996.400 đ`** | **Zero double-count với COGS** |

*(Lưu ý phụ: `07` đang định giá đá trong COGS ở mức `1.500 đ/kg = 30.000 đ/bao`, cao hơn nhẹ so với giá sỉ thực `22–25k/bao`, tạo biên an toàn khoảng `58–166k/tháng`.)*

### 3.3. Chi tiết toàn bộ vật tư tiêu hao Nhóm B (VNĐ/tháng)

| Khoản mục | Quy cách & Đơn giá `[T2: Proxy]` | Giả định SL (Low / Base / High) `[T3]` | Low | Base | High | Nguồn |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Giấy in bill & docket** (`K80`, `K57`) | `K80×65/80`: `11–18k/cuộn` (thùng 50); `K57`: `4,2–6k/cuộn` | `20+10` / `30+15` / `45+20` cuộn (`@13k+5k`, `14k+5,5k`, `15k+6k`) | `310.000` | `502.500` | `795.000` | [`thegioigiayinnhiet.com`](https://thegioigiayinnhiet.com/) |
| **Khăn giấy bàn / lót ly** | `30.000–50.000 đ/kg` | `8 kg @35k` / `12 kg @40k` / `18 kg @45k` | `280.000` | `480.000` | `810.000` | Thị trường sỉ TP.HCM |
| **Giấy vệ sinh cuộn lớn (`700g`)** | Tái chế `22–28k`, nguyên sinh `30–38k/cuộn` (3–4 WC) | `12 @28k` / `18 @34k` / `28 @36k` cuộn | `336.000` | `612.000` | `1.008.000` | Snippet `giayvesinhcuonlon.vn` |
| **Nước rửa chén & rửa ly bar** | Sunlight `3,8L`: `120–130k`; Ecolab/Diversey `5–20L`: `~700–2.000k` | Low: `2×120k`; Base: `2×130k + 350k`; High: trọn bộ bar | `240.000` | `610.000` | `1.100.000` | Snippet `vuhoangco.com.vn` / Horeco |
| **Hóa chất sàn, WC & rửa tay** | Sunlight sàn `3,6kg`: `~105–110k`; Vim `880ml`: `~35–37k`; Lifebuoy túi `400–450g`: `~52–55k` sỉ | `2+3+2` / `3+5+4 +150k khử khuẩn` / `4+8+6 +300k` | `419.000` | `848.000` | `1.366.000` | Snippet `nhaphanphoitieudung.com`, `coopsmile.vn` |
| **Túi rác** (`PE` + công nghiệp `60–120L`) | `35.000–55.000 đ/kg` | `5 kg @38k` / `8 kg @42k` / `12 kg @48k` | `190.000` | `336.000` | `576.000` | Snippet `mmvietnam.com` / `giathanh.com.vn` |
| **Găng tay** (PE / nitrile / cao su) | PE `15–30k/100 cái`; nitrile `75–110k/hộp`; cao su `20–25k/đôi` | `5+1+2` / `8+2+3` / `10+4+4` | `225.000` | `426.000` | `740.000` | Thị trường sỉ TP.HCM |
| **Đá viên bổ sung** *(đã trừ COGS)* | Xem đối soát Mục 3.2 | Net sau trừ `11,7 / 15,6 / 20,8` bao COGS | `1.657.500` | `2.785.000` | `3.996.400` | Mục 3.1–3.2 |
| **Bao bì take-away sáng** *(ly giấy + nắp cầu + ống hút + túi chữ T)* | Ly `400–850 đ` + nắp `180–250 đ` + ống hút `100–250 đ` + túi `120–150 đ` = **`~900–1.450 đ/bộ`** | `5 / 10 / 20` ly/ngày × `26` ngày = `130 / 260 / 520` ly *(đã kiểm tra `cur8-recipe-cogs.csv`: **CHƯA** có bao bì take-away!)* | `117.000` | `299.000` | `754.000` | [`inlynhanh.com`](https://www.inlynhanh.com/) `[T2]` |
| **Cộng Nhóm B (VNĐ/tháng)** | — | — | **`3.774.500`** | **`6.898.500`** | **`11.145.400`** | — |

---

## 4. Nhóm C — Bảo Trì Định Kỳ (Phân Bổ Hàng Tháng)

### 4.1. Căn cứ đơn giá & điểm cần lưu ý về thiết bị
1. **Kim đĩa than `Technics SL-1200MK5` (2 mâm):**
   - **Đơn giá:** Hộp kim nguyên bộ `Ortofon Concorde MKII DJ` khoảng `4,4–4,5 tr/chiếc` (hộp đôi Twin `8,8–9,0 tr`, nhà phân phối chính hãng [`dongthanh-hoaphuc.vn`](https://dongthanh-hoaphuc.vn/) `[T2]`). **Chỉ thay mũi kim rời (`Stylus MKII DJ`):** giá hãng `$60–65 USD` (`~1,50–1,65 tr`), về VN qua đại lý **`~1,80–2,20 tr/mũi`** (`[T2]`). Phương án tương đương **JICO N44-7 SD** (cho kim `Shure M44-7` đã ngưng SX): `$55–60 USD/mũi` (`2-pack $100–110`, [`jico-stylus.com`](https://www.jico-stylus.com/) `[T2]`).
   - **Tuổi thọ:** Theo khuyến cáo [`ortofon.com`](https://ortofon.com/), mũi kim DJ nên thay sau **`500 giờ`** sử dụng có cueing/back-cue (nghe thường tối đa `1.000 giờ`). Với 2 mâm chạy DJ T6–T7 + mở đĩa vinyl ban ngày (`~35–65 giờ/mâm/tháng`), chu kỳ thay thực tế **`~8–18 tháng/cặp`**.
   - **Bảo dưỡng mâm:** Tra dầu trục spindle, vệ sinh pitch fader, kiểm tra dây RCA/mass (`500k–1,0M/mâm/năm`).
2. **Hệ thống Hi-Fi cổ (`Altec Lansing A7`, `JBL 4344`, `McIntosh MC2300`, `Yamaha C2 + PC2002M`):**
   - Kiểm tra/vệ sinh chuyên sâu cơ bản tại TP.HCM: `150.000–350.000 đ/máy`; xử lý ù rè/mất kênh: `300.000–900.000 đ/lần`; thay tụ nguồn/linh kiện tốt: `450.000–2.000.000+ đ/lần` (`[T2]` snippet `phuctruongaudio.vn` / `dienmaydelta.com`). Phân bổ quỹ dự phòng định kỳ `3,6 / 8,4 / 16,8 tr/năm` (không gồm đại tu nâng cấp CapEx).
3. **Máy pha cà phê `Bezzera 2-group`:**
   - **Bột backflush `Urnex Cafiza 2` (900g):** `210.000–350.000 đ/hộp` ([`volcanovietnam.com`](https://www.volcanovietnam.com/) / `giaiphapdouong.com` `[T2]`).
   - **Gioăng (ron) đầu group E61/Bezzera:** `130.000–250.000 đ/cái` ([`epart.com.vn`](https://epart.com.vn/) `[T2]`; trọn bộ công thay 2 group `250.000–500.000 đ/lần`).
   - **Lõi lọc nước máy pha:** `Everpure MC2` `2,2–3,8 tr/lõi` hoặc `3M HF20-MS` `2,7–2,85 tr/lõi` (`[T2]` snippet `cleanwatersolutions.vn` / `tienthanhwater.com`).
   - **Dịch vụ kỹ thuật (`benhvienmaypha.com` live `[T1: Live Price]`):** Kiểm tra/chỉnh áp Scace **`350.000–500.000 đ/lần`**; rã lò hơi tẩy cặn axit citric máy `1–2 group` **`1.200.000–2.500.000 đ/lần`**; gói bảo trì B2B trọn gói `~500.000–850.000 đ/tháng` (`[T2]`).
4. **Vệ sinh máy lạnh (`2` cassette âm trần + `5` inverter treo tường + `6` cục nóng Terrace):**
   - **Nguồn live [`https://www.vesinhmaylanh.vn/`](https://www.vesinhmaylanh.vn/) `[T1: Live Price]`:** Giá đã gồm **cả dàn lạnh lẫn dàn nóng**, giảm **`10%`** từ 3 máy:
     - Treo tường Inverter: `180.000–200.000 đ/bộ`.
     - Âm trần cassette: `350.000 đ/bộ` (`2–3 HP`) đến `450.000 đ/bộ` (`4–5,5 HP`).
   - **Phát hiện kiểm chứng (cần đối chiếu thực địa):** Có **`7` dàn lạnh** (`2` cassette + `5` inverter) nhưng transcript chỉ ghi **`6` cục nóng trên Terrace** (có thể 1 cặp multi-split hoặc 1 cục nóng lắp ở ban công/tầng khác). Do giá niêm yết đã gồm cả dàn nóng, **không cộng trùng** tiền rửa cục nóng riêng; chỉ thêm dự phòng `150k/lượt` ở High cho vị trí chật/hầm nóng trên Terrace.

### 4.2. Chi tiết Nhóm C (phân bổ VNĐ/tháng)

| Khoản mục | Cách tính năm / chu kỳ `[T3]` | Low | Base | High | Tầng |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Mũi kim Technics SL-1200MK5** (2 mũi) | Low `2×1,6M/18th` · Base `2×2,0M/12th` · High `2×2,2M/8th` | `177.778` | `333.333` | `550.000` | `[T2]`/`[T3]` |
| **Bảo dưỡng cơ khí 2 mâm Technics** | Low `0` · Base `1,0M/năm` · High `2,0M/năm` | `0` | `83.333` | `166.667` | `[T3]` |
| **Hi-Fi vintage** (Altec A7, JBL 4344, McIntosh MC2300, Yamaha) | `3,6M` / `8,4M` / `16,8M` mỗi năm ÷ `12` | `300.000` | `700.000` | `1.400.000` | `[T2]`/`[T3]` |
| **Bezzera 2-group** (lọc + gioăng + Cafiza + PM/tẩy cặn) | Low `4,70M/năm` · Base `6,90M/năm` (`2,8M` lọc + `0,4M` ron + `0,9M` Cafiza + `1,0M` PM + `1,8M` tẩy cặn) · High: gói B2B `850k` + Cafiza `100k` | `391.667` | `575.000` | `950.000` | `[T1]`/`[T2]` |
| **Vệ sinh máy lạnh** (7 dàn + 6 cục nóng Terrace) & gas | Low: `2×1.440k/12` · Base: `(4×1.575k + 1.200k gas)/12` · High: `(6×1.860k + 2.400k)/12` | `240.000` | `625.000` | `1.130.000` | `[T1]`/`[T3]` |
| **Cộng Nhóm C (VNĐ/tháng)** | — | **`1.109.444`** | **`2.316.667`** | **`4.196.667`** | — |

---

## 5. Nhóm D — Hành Chính & Pháp Lý (Cập Nhật Đúng Quy Định 2025–2026)

### 5.1. Các thay đổi pháp lý quan trọng giai đoạn 2025–2026 (tránh giả định lỗi thời)
1. **Lệ phí môn bài = `0 đ` từ `01/01/2026`:** Theo Khoản 7 Điều 10 **Nghị quyết `198/2025/QH15`**, chấm dứt thu nộp lệ phí môn bài đối với cả doanh nghiệp và hộ kinh doanh kể từ `01/01/2026` `[T2: Snippet pháp luật]`. *(Tiết kiệm `1–2 tr/năm` so với quy định cũ.)*
2. **Bán rượu tiêu dùng tại chỗ (Nghị định `105/2017`, `17/2020`, `139/2025/NĐ-CP`):**
   - Không còn thủ tục xin cấp và gia hạn "Giấy phép bán lẻ rượu tiêu dùng tại chỗ" hàng năm như trước `2020`. Đã chuyển sang thủ tục **Đăng ký bán rượu tiêu dùng tại chỗ** (cho rượu `>= 5,5°` ABV) nộp tại **Bộ phận Một cửa UBND cấp xã/phường** (**UBND Phường Bến Thành, TP.HCM** từ `01/07/2025` theo mô hình chính quyền 2 cấp thay Phòng Kinh tế Q.1 cũ).
   - Chi phí hành chính nộp lần đầu rất thấp/không phát sinh phí gia hạn định kỳ; dự phòng `0 / 500k / 1.500k/năm` cho cập nhật hợp đồng/hồ sơ nhà cung cấp rượu hợp pháp và chi phí hỗ trợ thủ tục.
3. **Phòng cháy chữa cháy (Luật PCCC & CNCH `55/2024/QH15` + Nghị định `105/2025/NĐ-CP`, hiệu lực `01/07/2025`):**
   - **Nạp sạc bình chữa cháy** ([`chuachaytphcm.com`](https://chuachaytphcm.com/) `[T2]`): `8` bình cho nhà 4 tầng `220 m²` (`6` bình bột ABC `4 kg @80k` + `2` bình CO2 `MT3/MT5 @100k` = **`680.000 đ/lần`**).
   - **Bảo dưỡng hệ thống báo cháy/đèn Exit/Emergency (`<300 m²`):** `1,5–3,0 tr/lần` (bar/nhạc sống phức tạp `3,0–7,0 tr/lần` `[T2]`).
   - **Huấn luyện nghiệp vụ PCCC & CNCH:** `550.000–1.000.000 đ/người` `[T2]` *(định kỳ 5 năm/lần, nhưng quay vòng nhân sự F&B cần dự trù đào tạo mới `2–5` người/năm)*.
   - **Thiết bị truyền tin báo cháy (GSafe / Viettel SafeOne):** Phí duy trì **`300.000–500.000 đ/tháng`** (`G300/G400/G500`, gồm SIM 4G + Auto Call + bảo trì 1–2 lần/năm; [`gsafe.com.vn`](https://gsafe.com.vn/) `[T2]`). *(Phần cứng `4,5–6,0 tr` + lắp `1–3 tr` là CapEx, không gộp vào OpEx!)*
4. **Bản quyền âm nhạc thương mại (`VCPMC` — Nghị định `17/2023/NĐ-CP` Phụ lục II, cập nhật `134/2026/NĐ-CP` & lương cơ sở `2.530.000 đ/tháng` từ `01/07/2026` theo Nghị định `161/2026/NĐ-CP`):**
   - TP.HCM áp hệ số địa bàn **`100%`**. Áp dụng thực tế từ diện tích [`49-pho-duc-chinh-ho-so-dan-chung.md`](file:///Users/apple/business-simulation/mat-bang-cho-thue/phuong-ben-thanh/49-pho-duc-chinh-ho-so-dan-chung.md):
     - **Low** *(khung quán cà phê nền `137,44 m²` T1+T2)*: `(0,35 + 35×0,04 + 87,44×0,02) × 2.530.000 =` **`8.851.964 đ/năm`** (`737.664 đ/tháng`).
     - **Base** *(khung Bar/Lounge hệ số thấp `2,35`, tính `137,44 m²` khai thác nhạc)*: `(2,35 + 87,44×0,06) × 2.530.000 =` **`19.218.892 đ/năm`** (`1.601.574 đ/tháng`).
     - **High** *(khung Bar/Club hệ số `4,0`, tính cả `220,48 m²` 4 tầng)*: `(4,0 + 150×0,06 + 20,48×0,05) × 2.530.000 =` **`35.480.720 đ/năm`** (`2.956.727 đ/tháng`).
     - *Trần tối đa theo luật (`27 × lương cơ sở`):* `68.310.000 đ/năm` (`5.692.500 đ/tháng`). *Lưu ý rủi ro: chưa tính riêng quyền liên quan (`RIAV`) nếu phát bản ghi số/CD thương mại ngoài live/vinyl.*
5. **ATTP & khám sức khỏe định kỳ F&B:** Phí thẩm định ATTP theo `Thông tư 67/2021/TT-BTC`: `700.000 đ/lần` (`<200 suất/ngày`, hiệu lực `3` năm = `19.444 đ/tháng`; `>=200 suất/ngày`: `1.000.000 đ` = `27.778 đ/tháng`) + khám sức khỏe định kỳ hàng năm cho `11` nhân sự (`150k / 220k / 300k` mỗi người/năm).

### 5.2. Chi tiết Nhóm D (phân bổ VNĐ/tháng)

| Khoản mục | Low | Base | High | Tầng |
| :--- | :---: | :---: | :---: | :---: |
| Dịch vụ kế toán thuế thuê ngoài TP.HCM *(HKD / DN 31–100 CT / DN >100 CT + BHXH + quản trị)* | `1.200.000` | `2.000.000` | `3.500.000` | `[T2]` |
| PCCC: nạp bình + bảo dưỡng hệ thống + huấn luyện *(năm chia 12)* | `273.333` | `577.500` | `1.050.833` | `[T2]`/`[T3]` |
| PCCC: thuê bao thiết bị truyền tin báo cháy (`GSafe` / `SafeOne`) | `0` | `300.000` | `500.000` | `[T2]` |
| Đăng ký bán rượu tiêu dùng tại chỗ & cập nhật hồ sơ pháp lý | `0` | `41.667` | `125.000` | `[T2]`/`[T3]` |
| Lệ phí môn bài *(bãi bỏ từ 01/01/2026 — NQ 198/2025/QH15)* | `0` | `0` | `0` | `[T2]` |
| ATTP (`TT 67/2021` ÷ `36th`) + khám sức khỏe định kỳ `11` nhân sự | `156.944` | `221.111` | `302.778` | `[T2]`/`[T3]` |
| Bản quyền âm nhạc (`VCPMC`, HCMC `100%`, lương cơ sở `2,53 tr`) | `737.664` | `1.601.574` | `2.956.727` | `[T2]`/`[T3]` |
| **Cộng Nhóm D (VNĐ/tháng)** | **`2.367.941`** | **`4.741.852`** | **`8.435.338`** | — |

*(Lưu ý: phí kế toán `2,0M` thường chưa gồm VAT `8–10%` nếu ký gói doanh nghiệp lấy hóa đơn đỏ.)*

---

## 6. Kiểm Tra Chống Đếm Trùng (Handover Checklist cho `@breakeven-model`)

| Hạng mục ranh giới | Nằm ở file nào? | Tình trạng trong `08c` |
| :--- | :--- | :--- |
| Tiền mặt bằng `75M` + Điện `5M` + Nước `0,5M` + Rác `0,2M` + Mạng `0,4M` + MKT `20M` = `101,10M` | Dữ liệu nền người dùng (`05`) | Cộng riêng ở bảng tổng cuối (`109,00 / 116,13 / 126,65 tr`) — **KHÔNG lặp** |
| Cát-xê DJ (T6/T7) & Live Band (T4) | `08b-labor-bhxh-and-artist-fees.md` | **Loại trừ hoàn toàn (`0 đ`)** |
| Lương FT/PT, BHXH, `2% Service Charge` | `08b-labor-bhxh-and-artist-fees.md` | **Loại trừ hoàn toàn (`0 đ`)** |
| Phần cứng POS, máy in bill, thiết bị truyền tin PCCC (`4,5–6M + lắp 1–3M`), D&A | `08a-capex-hifi-fitout-and-equipment.md` | **Loại trừ hoàn toàn** *(lưu ý `08a` không trùng phí khởi tạo phần mềm `meInvoice` `0,5–1,0M` phân bổ 36th ở `08c`)* |
| Đá pha chế trong ly/bottle (`~11,7 / 15,6 / 20,8 bao/tháng`) | `07` / `08d` (COGS) | **Đã trừ khỏi tổng hóa đơn đá** tại Mục 3.2 |
| Bao bì take-away sáng (`130 / 260 / 520` ly/tháng) | `08c` (đã xác nhận CSV `07` **chưa có**) | Đưa vào một dòng riêng tại Mục 3.3 |
| Biến phí quẹt thẻ / QR (`0,38% / 0,87% / 1,48%` Net Sales) | Tách riêng làm biến phí `Variable%` | **Không nằm trong OpEx cố định** |
| Lệ phí môn bài `2026` | Đã bãi bỏ theo NQ `198/2025/QH15` | **`0 đ`** |

---

## 7. Khoảng Trống Cần Xác Minh Khi Khảo Sát Thực Địa (Channel Check)
1. **Ảnh bill thật tại CUR8:** Khóa tên phần mềm POS thực tế (`CukCuk` hay `iPOS`/`Sapo`/`KiotViet`), `% VAT`, `% SC`, và tỷ trọng thẻ / QR / tiền mặt.
2. **Hợp đồng đá viên Q.1 & tần suất giao:** Kiểm chứng `CUR8` lấy đá bi + đá vuông cocktail từ đại lý nào quanh Phó Đức Chính / Ký Con và số bao/ngày thực tế cuối tuần vs ngày thường.
3. **Số cục nóng máy lạnh thực tế:** Đối chiếu vì sao transcript ghi `6` cục nóng Terrace trong khi ảnh/kiểm kê ghi `7` dàn lạnh (`2` cassette + `5` inverter).
4. **Pháp nhân & nghĩa vụ thực tế:** Xác nhận mô hình **HKD** hay **Công ty TNHH** (ảnh hưởng phí kế toán & HĐĐT), tình trạng đóng **VCPMC/RIAV**, và việc lắp đặt **thiết bị truyền tin báo cháy** theo Nghị định `105/2025/NĐ-CP`.
5. **Tần suất dùng mâm than & lịch bảo trì Hi-Fi:** Hỏi kỹ thuật viên/Head Bar tần suất thay kim `Ortofon`/`Shure` và có đang trả hợp đồng PM cố định cho `Bezzera 2-group` không.
