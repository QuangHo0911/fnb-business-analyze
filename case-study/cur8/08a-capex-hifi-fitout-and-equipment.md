# Phân Tích CapEx Chi Tiết (Bottom-Up): Fit-out, Hi-Fi, Thiết Bị & Tồn Kho Đầu Kỳ — CUR8 Saigon

**Ngày tổng hợp:** 28/12/2026  
**Địa điểm:** 49 Phó Đức Chính, Phường Bến Thành *(cũ: Nguyễn Thái Bình)*, Quận 1, TP.HCM  
**Thời hạn thuê tham chiếu:** 3 năm (`36` tháng), giá thuê `75,00 tr đ/tháng`  
**Tỷ giá quy đổi tham chiếu:** `1 USD = 26.100 VNĐ` (`[T2: Proxy]`, tỷ giá bán ra Vietcombank — [`vietcombank.com.vn`](https://www.vietcombank.com.vn/en/To-Chuc/Trang-chu-DCTC/KHTC---Ti-gia---DCTC))  
**Đơn vị tiền tệ:** Triệu VNĐ (`tr`), làm tròn 2 chữ số thập phân (đã kiểm chứng bằng Python).

> **Quy ước tầng bằng chứng:**
> - **`[T1: Fact]`**: Thông tin sơ cấp từ Znews (lời khai Founder), website chính thức `cur8sgn.com/sound`, portfolio `eigh-t.com/cur8`, sơ đồ sổ hồng 1996, hoặc quan sát trực tiếp từ 5 ảnh nội thất thực tế.
> - **`[T2: Proxy]`**: Giá thị trường Việt Nam/quốc tế (Reverb, VNAV, đại lý thiết bị DJ/cà phê/máy lạnh/thang tải/nội thất) hoặc đơn giá thi công F&B TP.HCM 2025–2026.
> - **`[T3: Assumption]`**: Ước tính kỹ thuật/số lượng cho các hạng mục chưa có hóa đơn, báo giá hoặc bản vẽ hoàn công.

---

## 1. Tóm Tắt Điều Hành (Executive Summary)

So với ước tính sơ bộ trước đây (`2.000,00 tr` / `~2 tỷ đồng` trong [`05-breakeven-and-labor-analysis.md`](./05-breakeven-and-labor-analysis.md)), mô hình CapEx bottom-up dựa trên diện tích thật (`220,48 m²` khối chính 4 tầng), hồ sơ `Eigh-T Architects`, danh sách thiết bị âm thanh `/sound`, 5 ảnh nội thất thực tế và báo giá thị trường cho ra **tổng CapEx khấu hao ở mức Base là `2.489,74 tr` (`+489,74 tr`, tức `+24,5%` so với mốc 2 tỷ)**, chưa gồm tiền cọc thuê nhà và tồn kho đĩa than/CD nhập đứt.

| Chỉ tiêu (đơn vị: triệu VNĐ) | Low | **Base** | High | Ghi chú |
| :--- | :---: | :---: | :---: | :--- |
| **A. Thiết kế & Fit-out (khó thu hồi)** | `813,39` | **`1.184,14`** | `1.654,18` | Gồm phí Eigh-T, mặt tiền Brutalist, Sound Lab `>200 tr`, đèn/cầu disco, cửa PCCC, dự phòng 5/7/9% |
| **B. Thang tải thực phẩm 100 kg (cố định)** | `85,00` | **`105,00`** | `130,00` | Cabin/hố `0,9×0,9 – 1,1×1,2 m`, 3–4 điểm dừng, Inox 304 |
| **C. Hệ thống Hi-Fi, DJ & Live Music** | `560,10` | **`677,90`** | `866,10` | Gồm JBL 4344 (`~140 tr`), Altec A7, MC2300, Yamaha, CDJ-3000/2000, mixer DJ, Technics, trống/live |
| **D. Điều hòa (2 cassette + 5 inverter)** | `127,50` | **`156,50`** | `206,00` | Đã gồm vật tư ống đồng & công lắp đặt |
| **E. Thiết bị Quầy Bar, Bếp nhỏ & Công nghệ** | `203,40` | **`275,00`** | `400,90` | Bezzera 2-group, máy xay, lạnh bar/bếp, dehydrator, POS, bộ đàm, CCTV |
| **F. Nội thất rời & đèn bàn** | `61,00` | **`91,20`** | `129,30` | Ghế Wishbone, bàn vuông/tròn, băng ghế, sofa cong đỏ, ghế bar cao |
| **TỔNG CAPEX KHẤU HAO (A–F)** | **`1.850,39`** | **`2.489,74`** | **`3.386,48`** | So với mốc cũ `2.000 tr`: `-7,5%` / **`+24,5%`** / `+69,3%` |
| **Khấu hao 36 tháng (đường thẳng, `0%` thu hồi)** | `51,40`/th | **`69,16`/th** | `94,07`/th | Mức bảo thủ để thu hồi đủ tiền mặt trong 3 năm thuê (cũ: `55,56 tr/th`) |
| **Khấu hao kinh tế Hybrid (A+B = 0%, C–F có giá trị thanh lý)** | `38,36`/th | **`53,26`/th** | `73,50`/th | Phản ánh tài sản Hi-Fi/máy móc giữ giá (`572,32 tr` thanh lý Base sau 36 th) |
| **Khấu hao kinh tế ròng (tất cả nhóm trừ thanh lý)** | `37,92`/th | **`52,69`/th** | `72,76`/th | Trừ thêm đèn ray/cầu disco & thu hồi cơ khí thang tải (`20,55 tr` Base) |
| **Tiền cọc mặt bằng (`2–3 tháng × 75 tr`)** | `150,00` | **`225,00`** | `225,00` | **Không khấu hao** (tiền mặt đóng băng, hoàn lại cuối kỳ) |
| **Tồn kho ban đầu đĩa than/CD (*nhập đứt*)** | `24,00` | **`53,75`** | `97,50` | **Không khấu hao** (vốn lưu động hàng bán: `200/350/500` LP + `100/150/250` CD) |
| **TỔNG TIỀN MẶT BAN ĐẦU (chưa gồm kho F&B)** | **`2.024,39`** | **`2.768,49`** | **`3.708,98`** | *Memo: nếu cộng kho rượu/F&B mở quán ~`40/60/80 tr` → `2.064 / 2.828 / 3.789 tr`* |

**Điểm mấu chốt cho người ra quyết định:** Dù CapEx danh nghĩa Base (`2,49 tỷ`) cao hơn `~490 tr` so với mốc `2,0 tỷ`, riêng nhóm **Hi-Fi, DJ & Live (`677,90 tr`)** vẫn giữ ước tính **`~408,14 tr` (`~60,2%`) giá trị thanh lý sau 36 tháng**. Nhờ đó, mức **hao mòn kinh tế thực (`53,26 tr/th` Hybrid)** gần tương đương mốc `55,56 tr/th` cũ; ngược lại, nếu chủ quán muốn **thu hồi toàn bộ `2,49 tỷ` tiền mặt ngay trong 36 tháng mà không bán loa/máy**, gánh nặng khấu hao phải trích là **`69,16 tr/th`**.

---

## 2. Xác Nhận Đơn Vị Thiết Kế (`Eigh-T Architects`) & Diện Tích Mặt Bằng

### 2.1. Kết quả kiểm tra trực tiếp `https://www.eigh-t.com/`
- **Xác nhận dự án thật `[T1: Fact]`:** Qua kiểm tra `pages-sitemap.xml` và tải trực tiếp trang [`https://www.eigh-t.com/cur8`](https://www.eigh-t.com/cur8) (HTTP `200`), **Eigh-T Architects** (173 Trương Định, Q.3, TP.HCM; cũng là đơn vị thiết kế *Rabbithole Bar*, *Angels' Share Bar*, *CieL Dining*, *Okkio Thảo Điền*) **đã đăng CUR8 trong portfolio chính thức**:
  - *Location:* Ho Chi Minh, Viet Nam · *Project Year:* **2026** · *Typology:* **Commercial**.
  - *Mô tả chính thức:* *"Cur8 is a hybrid F&B destination that brings together a coffee shop on the ground floor and a bar on the upper floor... The facade draws inspiration from Brutalist architecture, featuring a stepped geometric composition paired with punch-hole windows."*
- **Không có báo giá công khai:** Đã kiểm tra sitemap, trang [`/profile`](https://www.eigh-t.com/profile) (HTTP `200`), [`/contact`](https://www.eigh-t.com/contact) (HTTP `200`) và tìm kiếm web: **Eigh-T Architects không niêm yết đơn giá thiết kế hay thi công theo `m²`**. Vì đây là studio thiết kế kiến trúc/nội thất BIM (không ghi rõ là tổng thầu thi công trọn gói), chi phí **phí thiết kế** được tách riêng theo benchmark TP.HCM (`300.000 – 650.000 đ/m²`, `[T2: Proxy]` từ [`thietkenoithatatz.com`](https://thietkenoithatatz.com/bao-gia-thiet-ke-noi-that-quan-cafe/) nâng biên cao cho studio boutique thiết kế mặt tiền Brutalist).

### 2.2. Diện tích trích xuất từ [`49-pho-duc-chinh-ho-so-dan-chung.md`](file:///Users/apple/business-simulation/mat-bang-cho-thue/phuong-ben-thanh/49-pho-duc-chinh-ho-so-dan-chung.md)

| Tầng (theo sơ đồ sổ hồng 1996) | Kích thước khối chính | DT khối chính (`m²`) | Phần phụ ngoài khối chính | Công năng hiện tại tại CUR8 (`03-online-field-research-and-gaps.md`) |
| :--- | :---: | :---: | :--- | :--- |
| **Tầng I (Trệt)** | `4,00 × 17,18 m` | **`68,72`** | Phần nhô sau ~`1,35 m` (WC, `~4,7 m²`, mờ) | Café & Bar (`10` chỗ ngồi, tối đa 12–15 khách), quầy pha chế, cặp Altec A7 |
| **Tầng II (Lầu 1)** | `4,00 × 17,18 m` | **`68,72`** | Ô thông tầng chữ X (`205 cm`) | Phòng trước **Sound Lab** `4,00 × 11,75 = 47,00 m²` (30 ngồi / 50 đứng) + thang/WC/phòng sau `21,72 m²` |
| **Tầng III (Lầu 2)** | `4,00 × 10,38 m` | **`41,52`** | Ban công trước `~0,95 × 4,00 = 3,80 m²` + **sân mái/Terrace trước `~27,2 m²`** | Bếp nhỏ / kho / vị trí nghi ngờ Record Shop *(Terrace có 6 cục nóng AC, chưa đèn/nước)* |
| **Tầng IV (Lầu 3)** | `4,00 × 10,38 m` | **`41,52`** | Ban công trước `~0,95 × 4,00 = 3,80 m²` | Phòng studio tập (`90k/giờ`) / khu workshop bỏ trống |
| **Tổng khối chính 4 tầng** | — | **`220,48 m²`** | `+ WC sau (~4,7) + 2 ban công (~7,6) ≈ 232,8 m²` *(chưa tính Terrace hở ~27,2 m²)* | — |

### 2.3. Bảng chi tiết Nhóm A — Thiết kế & Fit-out (tránh trùng Sound Lab `>200 tr`)

Tham chiếu mặt bằng giá thi công TP.HCM (`[T2: Proxy]`): [`thietkenoithatatz.com`](https://thietkenoithatatz.com/bao-gia-thiet-ke-noi-that-quan-cafe/) và [`dedcor.vn`](https://dedcor.vn/thiet-ke-quan-ca-phe/thi-cong-quan-cafe) ghi nhận gói Café/Bar/Lounge (chưa tính thiết bị âm thanh/pha chế chuyên dụng) phổ biến **`3,5 – 7,5 tr/m²`**.

| Hạng mục | Cơ sở tính (`m²` / đơn giá) | Low (`tr`) | **Base (`tr`)** | High (`tr`) | Tầng | Thu hồi 36 th |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| Phí thiết kế `Eigh-T Architects` | `220,48 m² × 0,30 / 0,45 / 0,65 tr/m²` | `66,14` | **`99,22`** | `143,31` | `[T2/T3]` | `0%` |
| Cải tạo mặt tiền Brutalist | `4m × ~14m`, bậc giật cấp + cửa punch-hole | `60,00` | **`100,00`** | `150,00` | `[T3]` | `0%` |
| Fit-out T1 Café & Bar (trừ nội thất rời/AC/máy) | `68,72 m² × 3,5 / 5,0 / 6,5 tr/m²` *(gạch, tường gạch trắng, ốp gỗ, quầy bar ván ép đỏ, hộc Altec A7, kệ rượu/vinyl, MEP, bẫy mỡ, WC, 3 hộp đèn)* | `240,52` | **`343,60`** | `446,68` | `[T2/T3]` | `0%` |
| **Sound Lab (T2 trước `47,00 m²`): trần tiêu âm & decor** | **Theo lời khai Znews: `> 200 tr`** *(không tính lại ở mục fit-out khác!)* | `200,00` | **`250,00`** | `320,00` | `[T1]` (Low) / `[T3]` | `0%` |
| Fit-out T2 cầu thang, hành lang & WC sau | `21,72 m² × 2,0 / 3,0 / 4,0 tr/m²` | `43,44` | **`65,16`** | `86,88` | `[T2/T3]` | `0%` |
| Fit-out T3 & T4 cơ bản (bếp nhỏ, kho, studio, workshop) | `83,04 m² × 1,5 / 2,2 / 3,2 tr/m²` | `124,56` | **`182,69`** | `265,73` | `[T2/T3]` | `0%` |
| Sân thượng / Terrace (`~27,2 m²`) | Dọn dẹp, lan can, bệ dàn nóng *(chưa có đèn/nước bán hàng)* | `5,00` | **`12,00`** | `25,00` | `[T3]` | `0%` |
| Đèn ray tracklight, LED cove, wall-wash & cầu gương disco | `~24–30` đèn ray + LED dây + 4 đèn tường + cầu disco 40–50 cm + motor | `20,00` | **`32,00`** | `48,00` | `[T2/T3]` | `15%` (`4,80` Base) |
| Cửa thép chống cháy thoát hiểm EI60/90 + PCCC | Cửa ~2 m² (`~1,5 tr/m²` theo [`bkvietnam.vn`](https://bkvietnam.vn/bao-gia-cua-chong-chay-moi-nhat-2024/)) + thanh panic bar + tay co thủy lực + đèn EXIT + báo khói + bình chữa cháy | `15,00` | **`22,00`** | `32,00` | `[T2]` | `0%` |
| *Tạm cộng Nhóm A (trước dự phòng)* | *Quy ra `220,48 m²`: `3,51 / 5,02 / 6,88 tr/m²`* | *`774,66`* | *`1.106,67`* | *`1.517,60`* | — | — |
| Dự phòng thi công nhà phố cũ 1960 | `5%` / `7%` / `9%` tạm cộng A *(thấp hơn khuyến nghị 10–20% của Dedcor vì đã tách thiết bị)* | `38,73` | **`77,47`** | `136,58` | `[T3]` | `0%` |
| **TỔNG NHÓM A (đã gồm dự phòng)** | **Quy ra `220,48 m²`: `3,69 / 5,37 / 7,50 tr/m²` (khớp dải `3,5–7,5 tr/m²`!)** | **`813,39`** | **`1.184,14`** | **`1.654,18`** | — | **`3,00 / 4,80 / 7,20`** |

*Kiểm tra chống trùng lắp:* Mục Sound Lab `200–320 tr` chỉ bao gồm vỏ âm học trần/tường, tường vữa đỏ hiệu ứng, LED hắt khe, hộc tủ loa JBL 4344 và khung DJ booth cố định; **không** tính trùng loa JBL/CDJ, ghế sofa cong đỏ, ghế bar cao, máy lạnh cassette hay cửa chống cháy.

---

## 3. Thang Tải Thực Phẩm (Nhóm B — Food Dumbwaiter `100 kg`)

Theo transcript nội bộ ([`03-online-field-research-and-gaps.md`](./03-online-field-research-and-gaps.md)), tòa nhà có **thang vận (`dumbwaiter`)** chuyển đồ ăn, nước, đá, ly bẩn giữa các tầng. Yêu cầu kỹ thuật mục tiêu: **tải trọng `100 kg`, hố/cabin `0,9×0,9 – 1,1×1,2 m`, cấu hình phổ thông, Inox 304, phục vụ 3–4 điểm dừng**.

- **Benchmark Việt Nam (`[T2: Proxy]`, tìm kiếm `fumico.vn`, `kasawa.com.vn`, `funas.vn`, `thangtaihang.vn`, `cokhicuongthinhphatvn.com`):**
  - Kích thước phổ biến tải `100 kg`: hố thang thông thủy `0,9×0,9` đến `1,0×1,2 m`, cabin `0,7×0,7` đến `0,7×0,8 m` (cao `0,8–0,9 m`).
  - Giá lắp đặt trọn gói tiêu chuẩn: **2 điểm dừng** `65–80 tr` → **3 điểm dừng** **`85–95 tr`** → **4 điểm dừng** **`95–110 tr`** (mỗi tầng phát sinh `+8–10 tr`).
  - Tùy chọn biến tần/PLC chống rung lắc cho ly cocktail: `+~10 tr`.
  - Nếu nhà 1960 **không có sẵn hố gạch/bê tông** và phải dựng khung hố thép định hình bao tôn/inox (`~1,5 tr/mét cao × 10–13 m`): `+~15–20 tr`.

| Kịch bản | Cấu hình giả định | Giá (`tr`) | Tầng | Thanh lý 36 th |
| :--- | :--- | :---: | :---: | :---: |
| **Low** | `100 kg`, **3 điểm dừng** (T1–T2–T3), bo vi xử lý cơ bản, tận dụng ô thông tầng sẵn | `85,00` | `[T2]` | `15%` (`12,75`) |
| **Base** | `100 kg`, **4 điểm dừng** (T1–T2–T3–T4) hoặc 3 stops + biến tần/PLC chống rung | **`105,00`** | `[T2]` | `15%` (`15,75`) |
| **High** | `100 kg`, **4 điểm dừng** + biến tần/PLC + khung thép bao hố thang `~12 m` | `130,00` | `[T2/T3]` | `15%` (`19,50`) |

*Ghi chú: Giá trị thanh lý 15% chỉ tính phần động cơ/inox khi tháo dỡ; ở kịch bản khấu hao 36 tháng bảo thủ, toàn bộ `105,00 tr` được khấu hao về `0`.*

---

## 4. Hệ Thống Hi-Fi, DJ & Nhạc Sống (Nhóm C — Tài Sản Có Thanh Khoản Cao)

Đối chiếu trực tiếp trang [`https://www.cur8sgn.com/sound`](https://www.cur8sgn.com/sound) (đã tải HTTP `200`, xác nhận từ *"Direct-Drive Analog Turntables"* số nhiều). Lưu ý **DJ Mixer không được nêu tên trên `/sound`** nhưng bắt buộc phải có để vận hành 2 cặp CDJ và 2 mâm đĩa than — được thêm rõ vào bảng và ghi chú `[T3]` để người dùng có thể tách riêng nếu cần.

| Thiết bị | SL | Tham chiếu Việt Nam & Quốc tế (quy đổi `26.100 đ/USD`) | Low (`tr`) | **Base (`tr`)** | High (`tr`) | Tầng | % Thanh lý 36 th |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **JBL 4344** (loa kiểm âm 4 đường tiếng) | 1 cặp | **Znews `[T1]`**: *"khoảng `140 tr`"* (bãi VN phổ thông trên `vnav.vn`: `80–95 tr`; QT Reverb: `$3.500–$7.500` ≈ `91–196 tr` chưa ship) | `130,00` | **`140,00`** | `155,00` | `[T1]` | `70%` |
| **Altec Lansing A7** *"Voice of the Theatre"* | 1 cặp | VN (`vnav.vn`): `60–90 tr` tùy củ bass 416 / họng 511B / thùng zin; QT [`reverb.com`](https://reverb.com/item/50934120-altec-lansing-a7-speaker-cabinets-with-401-18-horns-drivers): `$2.000–$3.500` (`52,2–91,3 tr`), hiếm tới `$5.000` (`130,5 tr` chưa ship) | `60,00` | **`75,00`** | `95,00` | `[T2]` | `70%` |
| **McIntosh MC2300** (power amp 300W/kênh) | 1 máy | VN: `85–100+ tr` (máy nặng gần 60 kg); QT [`reverb.com`](https://reverb.com/item/99219438-mcintosh-mc2300-stereo-power-amplifier-mint-condition): `$3.400–$3.995` (`88,7–104,3 tr` chưa ship) | `85,00` | **`95,00`** | `110,00` | `[T2]` | `75%` |
| **Yamaha C-2 (Pre) + PC2002M (Pow)** | 1 bộ | VN bãi Nhật: C-2 `3,5–4,5 tr` ([`vnav.vn`](https://vnav.vn/threads/pre-yamaha-c-2.81321/)) + PC2002M `7,5–8,8 tr` ([`vnav.vn`](https://vnav.vn/threads/thanh-ly-pow-yamaha-pc2002m-hang-sieu-thi-nhat.245749/)) = **`11,0–13,3 tr`**. *QT ([`hifizero.com`](https://www.hifizero.com/eng/index.php?q=Pc2002m)/eBay): `$1.300–$2.050` (`33,9–53,5 tr`)* | `11,50` | **`13,30`** | `34,00` | `[T2]` | `65%` |
| **Pioneer CDJ-3000** (Sound Lab booth) | 1 cặp (2 máy) | Mới chính hãng VN: `75–76 tr/chiếc` ([`techsound.vn`](https://techsound.vn/products/ban-dj-pioneer-cdj-3000), snippet `gmusic.com.vn` / `baochauelec.com`); Low giả định hàng lướt/xách tay `62 tr/cái` | `124,00` | **`151,00`** | `152,00` | `[T2]` | `55%` |
| **Pioneer CDJ-2000** (cũ, Café/backup booth) | 1 cặp (2 máy) | Đời đầu 2009 hiếm (~`18 tr/cái`); NXS cũ `25–33 tr/cái`; NXS2 cũ `35–45 tr/cái` *(VN market snippet)* | `36,00` | **`56,00`** | `80,00` | `[T2]` | `45%` |
| **DJ Mixer** *(suy luận `[T3]`, không ghi trên `/sound`)* | 1 máy | Pioneer DJM-900NXS2 cũ `30–35 tr`; mới chính hãng DJM-A9 **`79,48 tr`** ([`nexshop.vn`](https://nexshop.vn/ban-dj-pioneer-djma9-chinh-hang-p37892003.html)) | `30,00` | **`35,00`** | `79,50` | `[T2/T3]` | `50%` |
| **Technics SL-1200MK5** (mâm đĩa than) | 1 cặp (2 máy) | VN lẻ `12–20 tr/chiếc`, cặp tuyển **`30 tr/cặp`** ([`bandj.vn`](https://bandj.vn/san-pham/turntable-technics-sl1200-mk5-black-pair-cap/)); QT Reverb `$550–$1.100/máy` (`14,4–28,7 tr`), cặp `$1.800–$1.900` (`47,0–49,6 tr`) | `24,00` | **`30,00`** | `40,00` | `[T2]` | `75%` |
| **Kim DJ khởi đầu** *(2× Ortofon Concorde MKII)* | 1 cặp | Mix/DJ `~3,5 tr`; Scratch `4,99 tr`; Club **`5,40 tr`** ([`nghiathuyaudio.vn`](https://nghiathuyaudio.vn/san-pham/kim-dj-ortofon-concorde-mkii-club/)). *Kim thay thế định kỳ nằm ở OpEx `08c`, KHÔNG trùng lặp.* | `7,00` | **`10,40`** | `10,80` | `[T2]` | `0%` |
| **Bộ trống acoustic + Mixer Live 16 kênh + Micro Shure** | 1 bộ | Trống Pearl Roadshow/Yamaha Rydeen/Tama `13–25 tr` ([`vietthuong.vn`](https://vietthuong.vn/5-bo-trong-acoustic-dang-mua-nhat-nam-2019)) + thảm giảm rung `2 tr` + Mixer Sumico DM16 / digital 16ch `14,5–28 tr` ([`hdradio.vn`](https://hdradio.vn/ban-mixer-sumico-dm16.html)) + 2× SM58 (`3,8–4,2 tr`) + 1–2× SM57 (`3,5–3,8 tr`) + dây/chân `3,5–3,8 tr` | `40,60` | **`52,20`** | `74,80` | `[T2]` | `45%` |
| **Phụ kiện audio** (dây loa/tín hiệu, crossover, lọc nguồn, ổn áp, rack) | 1 lô | Ước tính kỹ thuật cho hệ thống vintage 2 phòng | `12,00` | **`20,00`** | `35,00` | `[T3]` | `30%` |
| **TỔNG NHÓM C** | — | *Base nếu trừ DJ Mixer suy luận (`35 tr`): `642,90 tr`* | **`560,10`** | **`677,90`** | **`866,10`** | — | **`343,50 / 408,14 / 513,11`** |

*Ghi chú định giá thanh lý:* Đồ Hi-Fi vintage hiếm (Altec A7, JBL 4344, McIntosh MC2300, Technics SL-1200MK5) có tính sưu tầm cao tại Việt Nam và quốc tế nên giả định giữ `70–75%` giá mua nếu bảo quản tốt; thiết bị điện tử số (CDJ, mixer) giữ `45–55%` do rủi ro ra đời mới sau 3 năm.

---

## 5. Kiểm Kê Trực Quan 5 Ảnh Nội Thất, Máy Lạnh (Nhóm D), Bar/Bếp/Tech (Nhóm E) & Nội Thất Rời (Nhóm F)

### 5.1. Nhật ký đối chiếu trực tiếp 5 ảnh nội thất đã tải lên (`[T1: Visual Inspection]`)

| Ảnh | Góc chụp | Vật dụng & thiết bị quan sát trực tiếp | Đối chiếu mô hình CapEx |
| :--- | :--- | :--- | :--- |
| [Photo 1 (`1a6a288f.jpg`)](file:///Users/apple/.gemini/antigravity/brain/524f0465-b5d6-472d-bc1e-fac056de1bca/.user_uploaded/media_1798471640261_1a6a288f.jpg) | **Sound Lab (hướng sân khấu)** | Cặp **JBL 4344** gắn hộc gỗ + kệ đĩa phải (`~50–60` LP); DJ booth acrylic xanh có đèn + kệ đĩa (`~40–60` LP); quả cầu gương disco; **1 máy lạnh âm trần cassette**; trần lưới đen + 2 hàng ray tracklight + LED cove đỏ; 4 đèn wall-wash tường; sofa băng cong đỏ; 3 bàn tròn mặt kính/đá chân cantilever; ghế bar cao bên trái; camera dome góc trái. | Nhóm A (vỏ âm học/LED/ray/disco), Nhóm C (JBL 4344/DJ), Nhóm D (cassette), Nhóm E (CCTV), Nhóm F (sofa/bàn/ghế bar), Inventory LP. |
| [Photo 2 (`832783ea.jpg`)](file:///Users/apple/.gemini/antigravity/brain/524f0465-b5d6-472d-bc1e-fac056de1bca/.user_uploaded/media_1798471650192_832783ea.jpg) | **Tầng trệt Café (nhìn ra mặt tiền)** | Tường gạch sơn trắng + LED hắt sàn; băng ghế dài nệm nâu (`~6 m`); **6 bàn vuông gỗ chân sắt** (2 bên trái + 4 dọc băng phải) + **6 đèn bàn sạc đồng thau**; **7+ ghế Wishbone gỗ đệm xanh teal** (thấy 7 rõ, cộng phần khuất/dự phòng `10–12` ghế); kệ đĩa tường phải (`~30–50` LP); quầy bar ván ép đỏ; máy lạnh treo tường góc quầy; đèn ray trắng + đèn EXIT treo trần; gạch lát xám khổ lớn. | Nhóm A (sàn/tường/ốp gỗ/đèn ray/EXIT), Nhóm D (1 split AC), Nhóm F (`10–12` ghế, `6` bàn, băng ghế `6 m`, `6` đèn), Inventory LP. |
| [Photo 3 (`15f5d6d2.jpg`)](file:///Users/apple/.gemini/antigravity/brain/524f0465-b5d6-472d-bc1e-fac056de1bca/.user_uploaded/media_1798471659162_15f5d6d2.jpg) | **Quầy Bar cận cảnh** | Quầy gỗ ép nhuộm đỏ có dải LED hắt đỏ + móc treo túi; kệ rượu gỗ (`~14+` chai vang, `~20+` chai rượu mạnh); **máy pha Bezzera 2-group inox**; **máy xay cà phê công nghiệp màu trắng**; **máy POS cảm ứng để bàn**; **2 máy xay sinh tố** (1 trắng nhỏ + 1 đen công nghiệp); **1 nồi chiên không dầu / lò mini đen**; bàn/quầy inox + chậu rửa đơn + vòi cổ ngỗng + **tủ lạnh bàn mát inox âm dưới quầy**; **1 máy lạnh treo tường inverter** (tem tiết kiệm điện xanh); camera dome CCTV góc trên phải; ly vang/rocks; tủ kho gỗ cao. | Nhóm A (quầy bar/kệ), Nhóm D (1 split AC), Nhóm E (Bezzera, máy xay, 2 blender, air fryer, inox/sink, bar fridge, POS, CCTV, glassware). |
| [Photo 4 (`77d83e80.jpg`)](file:///Users/apple/.gemini/antigravity/brain/524f0465-b5d6-472d-bc1e-fac056de1bca/.user_uploaded/media_1798471671318_77d83e80.jpg) | **Tầng trệt (nhìn về hậu)** | Cặp **Altec Lansing A7** âm hộc gỗ ván ép trắng sáng; bên dưới mỗi loa là 2 hộc sáng chứa **`~200–250` đĩa than LP**; **3 hộp đèn dẫn hướng** (`SOUND LAB` / `RECORD SHOP` / `...`); **máy lạnh treo tường inverter thứ 2** (hành lang sau, hiển thị `23°C`); cửa có tay co thủy lực; đèn EXIT + đầu báo khói + 2 camera CCTV; băng ghế nâu, bàn vuông + đèn đồng + ghế Wishbone. | Nhóm A (hộc gỗ/hộp đèn/cửa/PCCC), Nhóm C (Altec A7), Nhóm D (split AC #2), Nhóm E (CCTV), Inventory LP. |
| [Photo 5 (`f7d92718.jpg`)](file:///Users/apple/.gemini/antigravity/brain/524f0465-b5d6-472d-bc1e-fac056de1bca/.user_uploaded/media_1798471682599_f7d92718.jpg) | **Sound Lab (nhìn ra cửa sau)** | **Máy lạnh âm trần cassette** ở giữa trần; sofa băng cong đỏ + 3 bàn tròn chân cantilever; **6 ghế bar cao khung ống đỏ đệm đen** bên phải; **cửa thép thoát hiểm chống cháy có thanh đẩy panic bar + ô kính + đèn EXIT xanh**; 2 kệ đĩa góc sau có đèn hắt (`~30–40` LP); 4 đèn wall-wash tường + đèn ray + trần lưới đen. | Nhóm A (cửa PCCC, trần/đèn), Nhóm D (cassette), Nhóm F (6 ghế bar, sofa, 3 bàn), Inventory LP. |

### 5.2. Nhóm D — Hệ thống Điều hòa không khí (`2 máy lạnh công nghiệp/cassette + 5 máy lạnh inverter`)

*Đối chiếu chứng cứ:* Photo 1 & 5 ghi nhận máy lạnh âm trần cassette tại Sound Lab; Photo 3 & 4 thấy trực tiếp 2 máy treo tường inverter tại Tầng trệt. Theo [`03-online-field-research-and-gaps.md`](./03-online-field-research-and-gaps.md), Terrace đặt **`6` cục nóng máy lạnh** (khớp gần sát tổng `7` dàn lạnh `2 cassette + 5 split`; chênh 1 dàn nóng có thể do 1 bộ multi-split hoặc 1 cục nóng lắp ở ban công/vách sau). Theo yêu cầu đề bài, mô hình tính đủ **`2` máy lạnh công nghiệp/cassette + `5` máy lạnh inverter**:

| Hạng mục | SL | Tham chiếu giá VN (`[T2: Proxy]`) | Low (`tr`) | **Base (`tr`)** | High (`tr`) | Thu hồi 36 th |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: |
| **Máy lạnh âm trần Cassette Inverter (`3–5 HP`)** + vật tư/lắp | 2 bộ | Daikin ([`maylanhgiakho.com.vn`](https://maylanhgiakho.com.vn/may-lanh-am-tran-daikin/)): 3HP `32–33 tr`, 4HP `42–46 tr`, 5HP `49–52 tr` (+`2,5–4 tr` lắp đặt/bộ) | `69,00` *(2×3HP)* | **`82,00`** *(mix 3–4HP)* | `106,00` *(2×5HP)* | `30%` |
| **Máy lạnh treo tường Inverter (`1,5–2 HP`)** + vật tư/lắp | 5 bộ | Daikin/Panasonic ([`dienmayminhthanh.com`](https://dienmayminhthanh.com/may-lanh-treo-tuong-daikin)): 1,5HP `10,2–15,0 tr`, 2HP `16,2–20,5 tr` (+`1,2–2,0 tr` lắp đặt/bộ) | `58,50` *(5×1,5HP)* | **`74,50`** *(3×1,5 + 2×2HP)* | `100,00` *(cao cấp)* | `30%` |
| **TỔNG NHÓM D (7 bộ)** | **7** | *Khớp chi phí vệ sinh định kỳ `6` dàn nóng Terrace trong `08c`* | **`127,50`** | **`156,50`** | **`206,00`** | **`38,25 / 46,95 / 61,80`** |

### 5.3. Nhóm E — Thiết bị Quầy Bar, Bếp nhỏ & Công nghệ (ảnh + file `03`)

| Hạng mục | SL | Tham chiếu giá VN (`[T2: Proxy]`) | Low (`tr`) | **Base (`tr`)** | High (`tr`) | Tầng | Thanh lý 36 th |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **Bezzera 2-group** (Photo 3) | 1 | [`sieuthimaycaphe.vn`](https://sieuthimaycaphe.vn/danhmuc-sp/may-pha-ca-phe/bezzera/?orderby=date): B2016 DE `84–91 tr`, Moda `88–93 tr`, Arcadia PID `112–128 tr` | `84,00` | **`90,00`** | `120,00` | `[T2]` | `45%` |
| **Máy xay cà phê công nghiệp trắng** (Photo 3) | 1 | Eureka Helios 65/80 trắng `23–27 tr` *(snippet `fromcaudat.com`)*; dòng trung cấp `12–15 tr` | `12,00` | **`24,00`** | `27,00` | `[T2]` | `40%` |
| **Máy xay sinh tố** (Photo 3: 1 lớn + 1 nhỏ) | 2 | Omniblend TM-800A `2,6–3,5 tr`; TM-890/Vitamix `18–30 tr` *(snippet `vitamixvietnam.com.vn`)* | `4,50` | **`6,50`** | `22,00` | `[T2]` | `25%` |
| **Nồi chiên không dầu / lò mini đen** (Photo 3) | 1 | Sunhouse/Kangaroo/Philips `6–8L`: `1,0–4,5 tr` | `1,20` | **`2,20`** | `4,50` | `[T2]` | `15%` |
| **Máy sấy garnish inox** (file `03`) | 1 | Dehydrator inox 6–10 khay [`aloma.vn`](https://aloma.vn/may-say-hoa-qua-thit-dehydrator-6-khay-inox-say-kho-deo-thom-ngon-an-toan-thuc-pham/): `2,2–4,8 tr` | `2,50` | **`3,80`** | `4,80` | `[T2]` | `25%` |
| **Chậu rửa inox 1 hố + vòi cổ ngỗng + bàn inox sau bar** (Photo 3) | 1 hệ | Gia công Inox 304 + chậu/vòi cổ ngỗng `2,5–6,0 tr` *(ước tính tổng hệ 2,5–3 m)* | `10,00` | **`15,00`** | `22,00` | `[T2/T3]` | `35%` |
| **Tủ lạnh bar / bàn mát inox 1,5 m** (Photo 3 + file `03`) | 1 | [`dienmaynhatsinh.com`](https://dienmaynhatsinh.com/ban-dong-ban-mat-inox-1m5-lam-lanh-truc-tiep): liên doanh `11,5–14 tr`, quạt gió/nhập `18–27 tr` | `12,00` | **`18,00`** | `26,00` | `[T2]` | `35%` |
| **Tủ chill / ướp ly quầy bar** (file `03`) | 1 | Tủ mát cánh kính mini/bar `6–9 tr` (nhập `12–15 tr`) | `6,50` | **`9,00`** | `15,00` | `[T2]` | `35%` |
| **Tủ lạnh bếp/kho tầng trên** (file `03`) | 1 | Tủ mát/bàn mát đứng công nghiệp `12–26+ tr` | `12,00` | **`18,00`** | `26,00` | `[T2]` | `35%` |
| **Tủ đông bếp/kho** (file `03`) | 2 | Sanaky/tủ đông đứng 300–500L `6–14 tr/tủ` | `12,00` | **`18,00`** | `26,00` | `[T2]` | `35%` |
| **Ly thủy tinh, dụng cụ bar & bếp nhỏ** *(+25% dự phòng vỡ)* | 1 bộ | Vang/rocks/highball/coupe/shot/espresso, shaker, jigger, khay *(Ocean/Libbey/Lucaris)* | `15,00` | **`25,00`** | `40,00` | `[T3]` | `10%` |
| **Hệ thống POS** (1 để bàn Photo 3 + két/in + 2 cầm tay file `03`) | 1 hệ | Sunmi T2 `8,5–13,5 tr` / iMin D4 `11–19 tr` + 2× Sunmi V2s `3,5–5,5 tr` ([`tinthong.com`](https://tinthong.com/danh-muc/may-pos-ban-hang-cam-tay-v2pro-v2s/)) + két/in phụ | `18,50` | **`25,00`** | `36,00` | `[T2]` | `25%` |
| **Bộ đàm cầm tay** (file `03`) | 4–6 máy | Kenwood/Motorola phổ thông `0,8–1,6 tr/máy` ([`panaco.vn`](https://panaco.vn/may-bo-dam/bo-dam-kenwood/)) | `3,20` | **`6,00`** | `9,60` | `[T2]` | `20%` |
| **Hệ thống CCTV dome IP** (Photos 1, 3, 4) | 6–8 mắt | Trọn gói Hikvision 2–4MP ([`cameraphudinh.com.vn`](https://cameraphudinh.com.vn/tron-bo-4-camera-ip-2mp.html): `7,5–13,5 tr`/4 mắt) | `10,00` | **`14,50`** | `22,00` | `[T2]` | `20%` |
| **TỔNG NHÓM E** | — | — | **`203,40`** | **`275,00`** | **`400,90`** | — | **`71,67 / 93,16 / 131,74`** |

### 5.4. Nhóm F — Nội thất rời & Đèn bàn (Photos 1, 2, 4, 5)

| Hạng mục | SL | Tham chiếu giá TP.HCM (`[T2/T3]`) | Low (`tr`) | **Base (`tr`)** | High (`tr`) | Thanh lý 36 th |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: |
| T1: Ghế Wishbone gỗ sồi/ash đệm teal | `10–12` | `1,2–1,8 tr/ghế` *(snippet `bachhoanoithat.com.vn`)* | `12,00` | **`16,50`** | `21,60` | `35%` |
| T1: Bàn vuông gỗ chân sắt | `6` | `0,60–1,30 tr/bàn` | `3,60` | **`5,70`** | `7,80` | `30%` |
| T1: Ghế băng gỗ sồi nệm nâu (`~6 m`) | `~6 m` | `1,8–3,2 tr/m dài` | `10,80` | **`15,00`** | `19,20` | `20%` |
| T1: Đèn bàn sạc không dây nấm đồng thau | `6` | `0,30–1,20 tr/đèn` | `1,80` | **`3,60`** | `7,20` | `20%` |
| Sound Lab: Sofa băng cong bọc nhung đỏ (`~6 m`) | `~6 m` | Đóng cong theo yêu cầu, mút D40 nhung cao cấp `2,2–4,0 tr/m` | `13,20` | **`18,00`** | `24,00` | `20%` |
| Sound Lab: Bàn tròn mặt kính/đá chân cantilever | `3` | Gia công xưởng `1,2–2,5 tr/bàn` `[T3]` | `3,60` | **`5,40`** | `7,50` | `30%` |
| Sound Lab: Ghế bar cao khung đỏ đệm đen | `6` | `1,0–2,0 tr/ghế` | `6,00` | **`9,00`** | `12,00` | `35%` |
| T3/T4/Terrace: kệ kho inox, đồ rời studio, ghế nghỉ Terrace | 1 lô | Ước tính `[T3]` | `10,00` | **`18,00`** | `30,00` | `25%` |
| **TỔNG NHÓM F** | — | — | **`61,00`** | **`91,20`** | **`129,30`** | **`16,12 / 24,07 / 33,93`** |

---

## 6. Tiền Cọc & Tồn Kho Đĩa Than / CD *Nhập Đứt* (Không Khấu Hao)

**Tách riêng hoàn toàn khỏi CapEx tài sản cố định và khỏi D&A hàng tháng** để không làm méo P&L hoạt động:

1. **Tiền cọc thuê mặt bằng (`Deposit`):** Thông lệ mặt tiền Quận 1 từ `2–3 tháng × 75,00 tr`:
   - Low (`2 tháng`): **`150,00 tr`** · Base (`3 tháng`): **`225,00 tr`** · High (`3 tháng`): **`225,00 tr`**.
   - Bản chất: Tiền mặt đóng băng (refundable security deposit), thu về khi kết thúc hợp đồng thuê nếu bàn giao đúng cam kết.
2. **Tồn kho ban đầu Đĩa than (LP) & CD (*nhập đứt* — Working Capital):**
   - Đếm trực quan từ ảnh: `~200–250` LP dưới Altec A7 (Photo 4) + `50–60` cạnh JBL 4344 (Photo 1) + `40–60` trong DJ booth (Photo 1) + `30–50` kệ tường trước (Photo 2) + `30–40` góc cửa thoát hiểm (Photo 5) = **`~350–460` LP trưng bày**. *(Lưu ý: một phần có thể là đĩa cá nhân của Founder để nghe tại quán; cần hỏi xác nhận tỷ lệ đĩa bán vs đĩa sưu tầm.)*
   - Kiểm tra trần giá vốn theo giá bán lẻ CUR8 (`03-online-field-research-and-gaps.md`: **CD `150k`, LP `250k`**, không giảm giá): giá sỉ lô Nhật Bản (`[T2: Proxy]`) phổ biến **`30–80k/CD`** và **`100–250k/LP`** (loại tuyển hiếm cao hơn giá bán lẻ CUR8, nên lô bán `250k` buộc phải nhập lô xô `100–160k/LP` nếu không bán lỗ!).
   - **Low:** `200 LP × 100k + 100 CD × 40k` = **`24,00 tr`** `[T3]`
   - **Base:** `350 LP × 130k + 150 CD × 55k` (`500` đĩa) = **`53,75 tr`** `[T3]`
   - **High:** `500 LP × 160k + 250 CD × 70k` (`750` đĩa) = **`97,50 tr`** `[T3]`
   - *Hạch toán đúng:* Khi bán ra mới ghi nhận doanh thu và giá vốn (`COGS`), **tuyệt đối không trích khấu hao D&A**.
3. *Ghi chú memo (tách riêng):* Vốn lưu động mở quán cho tồn kho rượu vang/spirits/nguyên liệu ban đầu ước thêm **`~40 / 60 / 80 tr`** `[T3]` (trùng khớp ghi chú *hold stock* rượu ít bán ở `03`). `@breakeven-model` cần kiểm tra không cộng trùng với chu kỳ dòng tiền.

---

## 7. Tổng Hợp Khấu Hao Tháng (`D&A`, Hợp Đồng 36 Tháng) & So Sánh Mốc `2 Tỷ`

| Nhóm phân loại tài sản | Low (`tr`) | **Base (`tr`)** | High (`tr`) | % Base | D&A 36 th *(0% res)* | Thanh lý 36 th *(Base)* | D&A ròng *(Base)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **(a) Khó thu hồi (A Fit-out + B Dumbwaiter)** | `898,39` | **`1.289,14`** | `1.784,18` | `51,8%` | `24,96 /` **`35,81`** `/ 49,56` | `20,55` *(chỉ đèn + thang)* | `35,24` *(0% res: `35,81`)* |
| **(b) Di dời / bán lại được (C Hi-Fi + D HVAC + E Bar/Tech + F Nội thất)** | `952,00` | **`1.200,60`** | `1.602,30` | `48,2%` | `26,44 /` **`33,35`** `/ 44,51` | **`572,32`** *(C: `408,14`)* | **`17,45`** |
| **TỔNG KHẤU HAO (A–F)** | **`1.850,39`** | **`2.489,74`** | **`3.386,48`** | **`100,0%`** | **`51,40 / 69,16 / 94,07`** | **`592,87`** | **`52,69`** *(Hybrid: **`53,26`**)* |

**Khuyến nghị cho `@breakeven-model`:**
- **Cơ sở chính (`EBIT = 0` bảo thủ theo hợp đồng thuê 36 tháng):** dùng **`69,16 tr/tháng`** (Base; Low `51,40`, High `94,07`).
- **Độ nhạy khấu hao kinh tế (trừ giá trị thanh lý tài sản di dời C–F, A+B = 0):** dùng **`53,26 tr/tháng`** (Base; Low `38,36`, High `73,50`).
- **Độ nhạy cấu hình nhanh:**
  - Bỏ `DJ Mixer` suy luận (`-35 tr` Base) → CapEx **`2.454,74 tr`**, D&A 36 th **`68,19 tr/th`**.
  - Thang tải chỉ 3 điểm dừng (`-20 tr` Base) → CapEx **`2.469,74 tr`**.
- **Cash Payback:** tính trên **Tổng tiền mặt ban đầu (`2.768,49 tr` Base**, hoặc `2.828,49 tr` nếu tính kèm `60 tr` kho F&B), **không** nhầm lẫn với riêng CapEx `2.489,74 tr`.

---

## 8. Bàn Giao Chống Trùng Lặp (Handoff Boundary)

- **Với `@opex-admin` (`08c`):** Bộ kim DJ ban đầu (`Ortofon Concorde MKII`, `10,40 tr`) nằm ở CapEx; **kim thay thế hao mòn định kỳ** (`replacement styli`), bảo trì Hi-Fi/Bezzera/6 dàn nóng AC, phần mềm `MISA CukCuk` hàng tháng nằm ở `08c`.
- **Với `@labor-talent` (`08b`):** Không có bất kỳ khoản cát-xê DJ/Live Band nào trong file này.
- **Với `@breakeven-model` (`08`):** `Deposit` (`225 tr`) và `Đĩa than/CD nhập đứt` (`53,75 tr`) **KHÔNG** đưa vào D&A hàng tháng; chỉ cộng vào mẫu số tiền mặt bỏ ra ban đầu khi tính **Cash Payback**.

---

## 9. Danh Mục Nguồn & Trạng Thái Xác Minh URL

| Nhóm | Nguồn chính | Trạng thái / Ghi chú |
| :--- | :--- | :--- |
| Kiến trúc sư CUR8 | [`eigh-t.com/cur8`](https://www.eigh-t.com/cur8), [`/profile`](https://www.eigh-t.com/profile), [`/contact`](https://www.eigh-t.com/contact) | HTTP `200` (tải trực tiếp, xác nhận năm 2026 & mặt tiền Brutalist; không có báo giá công khai) |
| Danh sách thiết bị âm thanh | [`cur8sgn.com/sound`](https://www.cur8sgn.com/sound), [`00-business-model-and-sources.md`](./00-business-model-and-sources.md) (Znews `20/12/2026`) | HTTP `200` (xác nhận JBL 4344 `~140 tr`, Sound Lab `>200 tr`, *turntables* số nhiều) |
| Mặt bằng & 5 ảnh nội thất | [`49-pho-duc-chinh-ho-so-dan-chung.md`](file:///Users/apple/business-simulation/mat-bang-cho-thue/phuong-ben-thanh/49-pho-duc-chinh-ho-so-dan-chung.md) + 5 ảnh `.user_uploaded` | Đọc trực tiếp pixel từng ảnh và bản vẽ 4 tầng |
| Tỷ giá USD/VND | [`vietcombank.com.vn`](https://www.vietcombank.com.vn/en/To-Chuc/Trang-chu-DCTC/KHTC---Ti-gia---DCTC) | HTTP `200` (`26.100 đ/USD` bán ra) |
| Hi-Fi / DJ / Live | [`vnav.vn` (C-2)](https://vnav.vn/threads/pre-yamaha-c-2.81321/), [`vnav.vn` (PC2002M)](https://vnav.vn/threads/thanh-ly-pow-yamaha-pc2002m-hang-sieu-thi-nhat.245749/), [`hifizero.com`](https://www.hifizero.com/eng/index.php?q=Pc2002m), [`techsound.vn`](https://techsound.vn/products/ban-dj-pioneer-cdj-3000), [`bandj.vn`](https://bandj.vn/san-pham/turntable-technics-sl1200-mk5-black-pair-cap/), [`nghiathuyaudio.vn`](https://nghiathuyaudio.vn/san-pham/kim-dj-ortofon-concorde-mkii-club/), [`nexshop.vn`](https://nexshop.vn/ban-dj-pioneer-djma9-chinh-hang-p37892003.html), [`hdradio.vn`](https://hdradio.vn/ban-mixer-sumico-dm16.html), [`vietthuong.vn`](https://vietthuong.vn/5-bo-trong-acoustic-dang-mua-nhat-nam-2019) | HTTP `200` — riêng [`reverb.com` (Altec A7)](https://reverb.com/item/50934120-altec-lansing-a7-speaker-cabinets-with-401-18-horns-drivers) & [`reverb.com` (MC2300)](https://reverb.com/item/99219438-mcintosh-mc2300-stereo-power-amplifier-mint-condition) trả `403` bot-block nhưng trích từ `search_web`; các tin Altec/JBL cũ khác trên `vnav.vn` và `gmusic.com.vn` / `baochauelec.com` dẫn theo snippet `search_web` |
| Fit-out & PCCC | [`thietkenoithatatz.com`](https://thietkenoithatatz.com/bao-gia-thiet-ke-noi-that-quan-cafe/), [`dedcor.vn`](https://dedcor.vn/thiet-ke-quan-ca-phe/thi-cong-quan-cafe), [`bkvietnam.vn`](https://bkvietnam.vn/bao-gia-cua-chong-chay-moi-nhat-2024/) | HTTP `200` |
| Thang tải thực phẩm 100 kg | Snippet `search_web`: `fumico.vn`, `kasawa.com.vn`, `funas.vn`, `thangtaihang.vn`, `cokhicuongthinhphatvn.com` | `[T2: Proxy]` *(deep link redirect trả `404` với script kiểm tra tự động nên ghi theo domain gốc)* |
| Máy lạnh, Bar, Bếp, Tech | [`maylanhgiakho.com.vn`](https://maylanhgiakho.com.vn/may-lanh-am-tran-daikin/), [`dienmayminhthanh.com`](https://dienmayminhthanh.com/may-lanh-treo-tuong-daikin), [`sieuthimaycaphe.vn`](https://sieuthimaycaphe.vn/danhmuc-sp/may-pha-ca-phe/bezzera/?orderby=date), [`dienmaynhatsinh.com`](https://dienmaynhatsinh.com/ban-dong-ban-mat-inox-1m5-lam-lanh-truc-tiep), [`aloma.vn`](https://aloma.vn/may-say-hoa-qua-thit-dehydrator-6-khay-inox-say-kho-deo-thom-ngon-an-toan-thuc-pham/), [`tinthong.com`](https://tinthong.com/danh-muc/may-pos-ban-hang-cam-tay-v2pro-v2s/), [`panaco.vn`](https://panaco.vn/may-bo-dam/bo-dam-kenwood/), [`cameraphudinh.com.vn`](https://cameraphudinh.com.vn/tron-bo-4-camera-ip-2mp.html) | HTTP `200` — riêng ghế Wishbone (`bachhoanoithat.com.vn`), máy xay trắng (`fromcaudat.com`), Vitamix (`vitamixvietnam.com.vn`) dẫn theo snippet `search_web` |

## 10. Khoảng Trống Cần Hỏi Trực Tiếp Chủ Quán (Open Gaps)
1. **Phí thực tế Eigh-T Architects** và hóa đơn tổng thầu xây dựng (đặc biệt xác nhận có tận dụng sẵn cầu thang/khung nhà cũ hay cắt sàn lắp thang tải).
2. **Tài sản mua mới vs mang từ bộ sưu tập riêng / mua cũ:** cặp JBL 4344, Altec A7, McIntosh MC2300, Yamaha, CDJ-2000/3000, Technics SL-1200MK5 và bộ đĩa than trên kệ — có thể một phần là tài sản cá nhân chủ đầu tư chuyển sang thay vì chi tiền mặt mới.
3. **Model DJ Mixer thực tế** và số lượng CDJ chính xác (2× CDJ-3000 + 2× CDJ-2000 hay chỉ 1× mỗi loại cho 1 booth).
4. **Cấu trúc máy lạnh:** xác nhận đúng 2 cassette + 5 treo tường và lý do chỉ thấy 6 dàn nóng trên Terrace.
5. **Tiền cọc thuê thực tế** (2 hay 3 tháng) và tỷ lệ **đĩa than nhập đứt để bán vs đĩa sưu tầm trưng bày**.
