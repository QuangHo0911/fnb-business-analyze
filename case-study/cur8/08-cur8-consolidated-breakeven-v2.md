# Mô Hình Chi Phí Hợp Nhất & Ngưỡng Doanh Thu Hòa Vốn (v2.0): CUR8 Saigon

**Ngày tổng hợp:** 28/12/2026  
**Địa điểm:** 49 Phó Đức Chính, Phường Bến Thành *(cũ: Nguyễn Thái Bình)*, Quận 1, TP.HCM  
**Cơ sở vận hành:** Thuê `36 tháng` (`75,00 tr đ/tháng`) · Mở cửa Thứ 3 – Chủ nhật (nghỉ Thứ 2) = **`26 ngày/tháng`**, **`4,3333 tuần/tháng`** (`~13 đêm sự kiện/tháng`) · Sức chứa **`10` ghế Café trệt + Sound Lab `30` ngồi / `50` đứng**.  
**Đơn vị tiền tệ:** Triệu VNĐ (`tr`), tính trên **`Net Sales` = doanh thu thuần theo giá menu chưa gồm VAT & Service Charge**. Mọi con số được kiểm chứng bằng Python từ 4 báo cáo thành phần và [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv).

**Tài liệu đầu vào hợp nhất (không chỉnh sửa bản gốc):**
- CapEx, Hi-Fi, máy lạnh, cọc & tồn kho đĩa: [`08a-capex-hifi-fitout-and-equipment.md`](./08a-capex-hifi-fitout-and-equipment.md)
- Quỹ lương `9 FT + 2 PT`, BHXH/KPCĐ 2026, `2%` SC & cát-xê nghệ sĩ: [`08b-labor-bhxh-and-artist-fees.md`](./08b-labor-bhxh-and-artist-fees.md)
- OpEx bổ sung (`MISA CukCuk`, đá ròng, tiêu hao, bảo trì, pháp lý) & phí thẻ/QR: [`08c-opex-pos-consumables-maint-admin.md`](./08c-opex-pos-consumables-maint-admin.md)
- Mô hình COGS `50 ml`, `Happy Hour 450k++` & `Game Hour 2+1`: [`08d-cogs-50ml-hh-gamehour-update.md`](./08d-cogs-50ml-hh-gamehour-update.md) + [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv)

> **Tầng bằng chứng:**
> - **`[T1: Fact]` / `[T1: Legal]` / `[T1: Live Price]`**: Dữ liệu sơ cấp từ `cur8sgn.com`, `eigh-t.com/cur8`, Znews, Eventbrite, 5 ảnh nội thất, `49-pho-duc-chinh-ho-so-dan-chung.md`, giá niêm yết live `cukcuk.vn`/`meinvoice.vn`/`vesinhmaylanh.vn`/`benhvienmaypha.com`, và quy định pháp luật 2026 (`NĐ 293/2025`, `NĐ 105/2026`, `NQ 198/2025`, `NĐ 70/2025`).
> - **`[T2: Proxy]`**: Giá thị trường VN/quốc tế cho thiết bị Hi-Fi, fit-out, thang tải, lương Q.1, cát-xê DJ/band TP.HCM, nguyên liệu pha chế/Apero.
> - **`[T3: Assumption]`**: Ghi đè vận hành của người dùng, tỷ trọng mix doanh thu `A/B/C/D`, mức độ thâm nhập khuyến mãi, cấu trúc thanh toán thẻ/QR và tỷ trọng doanh thu ngày/đêm.

---

## 1. Tóm Tắt Điều Hành (Answer-First)

Khi đưa đầy đủ chi phí còn thiếu vào mô hình (`CapEx v2`, `OpEx v2`, `DJ/Live Band`, `COGS 50 ml + khuyến mãi` và `phí quẹt thẻ/QR`), **ngưỡng doanh thu thuần hòa vốn `EBIT = 0` (khấu hao đủ 36 tháng) của CUR8 tăng `+153,25 tr/tháng` (`+40,5%`) so với bản ước tính sơ bộ `05` (`378,02 tr` → `531,27 tr/tháng`, tức `20,43 tr/ngày`)**.

### Bảng chốt chỉ tiêu cốt lõi — Kịch bản **Base v2.0** (`B. Balanced Hybrid`, `Mod Promo 2 GLS Torre`, `Base B` lương, `36m SL`, `SC pass-through`)

| Mục tiêu vận hành | DT thuần / tháng | DT thuần / ngày *(÷26)* | EBITDA | EBIT | Lợi nhuận sau thuế *(CIT 20%)* | Dòng tiền sau thuế *(ATCF)* | Prime Cost *(Nhân sự+COGS)* | All-in PC *(+Nghệ sĩ)* | Hoàn vốn *(Pre / Post CIT)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Hòa vốn tiền mặt (`EBITDA = 0`)** | **`427,33 tr`** | `16,44 tr` | `0,00 tr` | `-69,16 tr` | `-69,16 tr` | `0,00 tr` | `57,8%` | `72,0%` | Không hoàn |
| **2. Hòa vốn `EBIT = 0` (đủ khấu hao 36 th)** | **`531,27 tr`** | **`20,43 tr`** | `69,16 tr` | `0,00 tr` | `0,00 tr` | `69,16 tr` | **`52,8%`** | **`64,3%`** | `40,0 / 40,0 th` |
| **3. Lãi `EBIT = 10%`** | **`625,24 tr`** | `24,05 tr` | `131,68 tr` | `62,52 tr` | `50,02 tr` | `119,18 tr` | `49,8%` | `59,5%` | `21,0 / 23,2 th` |
| **4. Lãi `EBIT = 15%`** | **`685,90 tr`** | `26,38 tr` | `172,05 tr` | `102,89 tr` | `82,31 tr` | `151,47 tr` | `48,3%` | `57,1%` | `16,1 / 18,3 th` |
| **5. Lãi `EBIT = 20%`** | **`759,60 tr`** | `29,22 tr` | `221,08 tr` | `151,92 tr` | `121,54 tr` | `190,70 tr` | `46,8%` | `54,7%` | `12,5 / 14,5 th` |

**Cấu trúc chi phí Base v2.0 nền:**
- **CapEx khấu hao (A–F):** **`2.489,74 tr`** (`+489,74 tr` / `+24,5%` vs mốc cũ `2.000 tr`) · **D&A 36 tháng (`0%` thanh lý):** **`69,16 tr/th`** *(Hybrid có thanh lý C–F: **`53,26 tr/th`**)*.
- **Tổng tiền mặt ban đầu (`Upfront Cash`):** **`2.768,49 tr`** (gồm `225,00 tr` cọc + `53,75 tr` đĩa than/CD nhập đứt; nếu thêm tồn kho F&B/rượu mở quán `~60 tr` → **`2.828,49 tr`**).
- **Tổng định phí tiền mặt (`Fixed Cash`):** **`284,32 tr/th`** (`OpEx 116,13` + `Lương Base B 107,53` + `DJ/Band 60,67`).
- **Tổng định phí tính EBIT (`36m SL`):** **`353,48 tr/th`** *(cơ cấu: Lương **`30,4%`**, Mặt bằng `75 tr` **`21,2%`**, Khấu hao **`19,6%`**, DJ/Band **`17,2%`**, OpEx còn lại **`11,6%`**)*.
- **Biến phí Base (`Variable%`):** **`33,46%`** (`COGS 32,60%` + `Thẻ/QR 0,87%`; biên đóng góp **`CM = 66,54%`**). *(Nếu `2% SC` trích từ doanh thu menu → `Var = 35,46%`, `CM = 64,54%`, BE EBIT tăng lên `547,74 tr`.)*

**Ba kết luận quyết định cho chủ quán / nhà đầu tư:**
1. **Hai yếu tố kéo hòa vốn lên mạnh nhất là cát-xê nghệ sĩ (`+80,89 tr` DT) và giá vốn thật + khuyến mãi (`+53,12 tr` DT):** Riêng `13 đêm/tháng` Live Band & DJ (`60,67 tr`) gấp `3×` ngân sách Marketing (`20 tr`) và đòi hỏi bán thêm `8,27 tr` mỗi tối Thứ 4 (Free Entry, không min spend) mới tự bù phí ban nhạc.
2. **Kiểm soát combo `Happy Hour 450k++` là ưu tiên kiểm tra số 1:** Nếu `450k++` chỉ là **`2 ly Torre Oria + 1 Pizza`** (`COGS 66,4%` lẻ / `51,4%` B2B), quán còn biên để lấp giờ chết. Nếu thực tế là **`1 chai + 1 Pizza`** (`COGS 116,0%` lẻ / `93,6%` B2B), mỗi combo lỗ gộp `-53k` đến `-351k`, đẩy hòa vốn Heavy lên **`596,94 tr` (`Torre Oria`)** hoặc **`659,42 tr` (`Veuve Guillot`)**.
3. **Sức chứa vật lý `10 ghế Café + Sound Lab 50 khách đứng` không đủ gánh `531–686 tr` nếu chỉ dựa vào lượng khách `@350k`:** Nếu Café sáng giữ mức `~1,2 tr/ngày` (`31,2 tr/th`), 8–9 đêm cuối tuần phải đạt `~34 tr/đêm` ở `EBIT=0` (vượt trần 1 lượt `50 × 350k = 17,5 tr`). Để đạt lãi `EBIT ≥ 15%`, CUR8 bắt buộc dựa vào **`Bottle Service` / AOV ≥ `450–650k`**, **`Private Hire` (1–2 buyout/tháng)**, hoặc **siết chi phí nghệ sĩ + đàm phán giá sỉ `B2B`**.

---

## 2. Kiểm Toán Chống Đếm Trùng & Ranh Giới Liên Tài Liệu

Trước khi hợp nhất, toàn bộ 4 tệp đầu vào đã được đối soát chéo:

| Hạng mục ranh giới | Nơi ghi nhận duy nhất | Trạng thái đối soát |
| :--- | :--- | :--- |
| **Sound Lab tiêu âm & decor (`>200 tr`)** | `08a` Nhóm A (`200 / 250 / 320 tr`) | **Không trùng** với fit-out T1 (`68,72 m²`), hành lang/WC T2 (`21,72 m²`) hay T3+T4 (`83,04 m²`). Sound Lab `47 m²` chỉ tính 1 lần. |
| **Cát-xê DJ (T6/T7) & Live Band (T4)** | `08b` (`36,83 / 60,67 / 97,50 tr`) | **Không trùng** — `08c` và `08a` đều ghi `0 đ`. |
| **Kim DJ Ortofon (`Technics SL-1200MK5`)** | Cặp khởi đầu: `08a` (`10,40 tr`) · Mũi thay định kỳ: `08c` (`333k/th`) | **Không trùng** — tách rõ tài sản đầu kỳ vs hao mòn vận hành. |
| **POS (`MISA CukCuk`) & HĐĐT (`meInvoice`)** | Phần cứng: `08a` (`25,00 tr`) · Thuê bao + khởi tạo phần mềm (`1 tr ÷ 36th`): `08c` | **Không trùng** — `CukCuk` đã bỏ phí khởi tạo (`0 đ`). |
| **Đá viên** | Đá pha trong ly/bottle: `07`/`08d` (COGS) · Đá ướp xô/hao hụt: `08c` | **Đã trừ** `11,7 / 15,6 / 20,8` bao `20 kg` (`292,5k / 390k / 457,6k`) khỏi tổng hóa đơn đá trước khi vào `08c`. *(Biên an toàn nhỏ `58–166k/th` vì COGS định giá `30k/bao`, thực tế sỉ Q.1 `22–25k/bao`.)* |
| **Bao bì take-away sáng** | `08c` (`117k / 299k / 754k/th`) | Đã xác nhận `cur8-recipe-cogs-v2.csv` có `0` bao bì take-away. |
| **Tiền cọc & tồn kho đĩa than/CD *nhập đứt*** | `08a` Mục 6 (`225,00 tr` + `53,75 tr` Base) | **Loại khỏi D&A hàng tháng**; chỉ đưa vào mẫu số `Upfront Cash` khi tính **Cash Payback**. |
| **Phí quẹt thẻ / QR (`0,38% / 0,87% / 1,48%`)** | Biến phí `Variable%` | **Không nằm trong OpEx cố định** `08c`. |
| **Lệ phí môn bài `2026`** | `08c` (`0 đ`) | Đã bãi bỏ từ `01/01/2026` theo `NQ 198/2025/QH15`. |
| **Phụ cấp ăn & gửi xe** | `08b` (`0 đ`) | Đúng ghi đè của người dùng. |
| **Lưu ý khe hở nhỏ: Thiết bị truyền tin PCCC** | `08c` tính thuê bao `300k/th` (Base) / `500k/th` (High), chưa tính phần cứng `GSafe/SafeOne` (`~5,5–9,0 tr` gồm lắp) trong `08a` | Nếu chưa lắp: phát sinh thêm **`+5,5 đến +9,0 tr` CapEx** (`+0,15–0,25 tr/th` D&A → BE tăng chỉ **`+0,23–0,38 tr/th`**), không ảnh hưởng kết luận. |
| **Lưu ý sai số làm tròn `1 đồng` ở `08c` Low** | `650.389 + 3.774.500 + 1.109.444 + 2.367.941 = 7.902.274 đ` | `08c` hiển thị `7.902.275 đ` do cộng số thực chưa làm tròn rồi làm tròn sau (lệch `0,000001 tr`). |

---

## 3. Tổng Hợp Đầu Tư Ban Đầu (CapEx v2), D&A & Vốn Tiền Mặt Ban Đầu

### 3.1. CapEx khấu hao (`A–F`), so sánh mốc `~2 tỷ` & D&A `36 tháng`

| Nhóm tài sản (đơn vị: triệu VNĐ) | Low | **Base** | High | % Base | D&A `36m SL` *(Base)* | Thanh lý `36m` *(Base)* | Phân loại thu hồi |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A. Thiết kế (`Eigh-T`) & Fit-out** *(gồm Sound Lab `>200 tr`, dự phòng 5/7/9%)* | `813,39` | **`1.184,14`** | `1.654,18` | `47,6%` | `32,89` | `4,80` *(chỉ đèn/disco)* | Khó thu hồi (`0%` ở Hybrid) |
| **B. Thang tải thực phẩm `100 kg`** *(3–4 stops)* | `85,00` | **`105,00`** | `130,00` | `4,2%` | `2,92` | `15,75` *(cơ khí/inox)* | Khó thu hồi (`0%` ở Hybrid) |
| **C. Hi-Fi, DJ & Live** *(JBL 4344, Altec A7, MC2300, Yamaha, CDJ, Technics, trống)* | `560,10` | **`677,90`** | `866,10` | `27,2%` | `18,83` | **`408,14`** *(60,2%)* | Di dời / thanh khoản cao |
| **D. Điều hòa** *(2 cassette + 5 inverter split, đã lắp)* | `127,50` | **`156,50`** | `206,00` | `6,3%` | `4,35` | `46,95` *(30%)* | Di dời được |
| **E. Quầy Bar, Bếp nhỏ, POS, Bộ đàm, CCTV** | `203,40` | **`275,00`** | `400,90` | `11,0%` | `7,64` | `93,16` *(33,9%)* | Di dời được |
| **F. Nội thất rời & đèn bàn** | `61,00` | **`91,20`** | `129,30` | `3,7%` | `2,53` | `24,07` *(26,4%)* | Di dời được |
| **TỔNG CAPEX KHẤU HAO (A–F)** | **`1.850,39`** | **`2.489,74`** | **`3.386,48`** | **`100,0%`** | **`69,16`** | **`592,87`** | — |
| *Chênh vs mốc cũ `2.000,00 tr` (`05`)* | *`-149,61` (`-7,5%`)* | ***`+489,74` (`+24,5%`)*** | *`+1.386,48` (`+69,3%`)* | — | *`+13,60`/th* | — | — |

### 3.2. Ba cơ sở khấu hao tháng (`D&A`) & Tổng tiền mặt cần chuẩn bị (`Upfront Cash`)

| Chỉ tiêu (triệu VNĐ) | Low | **Base** | High | Ghi chú sử dụng |
| :--- | :---: | :---: | :---: | :--- |
| **D&A `36m` đường thẳng (`0%` thanh lý)** | `51,40`/th | **`69,16`/th** | `94,07`/th | **Cơ sở chính (bảo thủ thu hồi đủ tiền mặt trong 36 th)** |
| **D&A kinh tế Hybrid (`A+B=0%`, `C–F` trừ thanh lý)** | `38,36`/th | **`53,26`/th** | `73,50`/th | Độ nhạy kinh tế (`C–F` thanh lý `469,54 / 572,32 / 740,58 tr`) |
| **D&A kinh tế ròng (tất cả trừ thanh lý)** | `37,92`/th | `52,69`/th | `72,76`/th | Trừ thêm đèn ray & inox thang tải (`20,55 tr` Base) |
| Tiền cọc thuê mặt bằng (`2–3 th × 75 tr`) | `150,00` | **`225,00`** | `225,00` | Không khấu hao; hoàn cuối hợp đồng |
| Tồn kho đầu kỳ Đĩa than/CD (*nhập đứt*) | `24,00` | **`53,75`** | `97,50` | Không khấu hao (`200/350/500 LP + 100/150/250 CD`) |
| **Tổng tiền mặt ban đầu (`Upfront Cash`)** | **`2.024,39`** | **`2.768,49`** | **`3.708,98`** | **Mẫu số chính tính Cash Payback** |
| *Memo: + Tồn kho rượu/F&B mở quán* | *`+40,00` → `2.064,39`* | *`+60,00` → `2.828,49`* | *`+80,00` → `3.788,98`* | *Kiểm tra độ nhạy vốn lưu động* |
| **Vốn ròng thực tiêu hao sau 36 th** *(nếu bán được C–F & thu cọc + đĩa)* | `1.380,85` | **`1.917,42`** | `2.645,90` | *Khớp đúng `36 ×` Hybrid D&A (`38,36 / 53,26 / 73,50 tr/th`)* |

---

## 4. Tổng Hợp Định Phí Tiền Mặt & Định Phí Đủ Khấu Hao (Hàng Tháng)

| Khoản mục chi phí cố định (triệu VNĐ/tháng) | Low | **Base** | High | % trên `FE Base` (`353,48`) | Ghi chú đối soát |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **OpEx nền hiện có** *(Thuê `75`, Điện `5`, Nước `0,5`, Rác `0,2`, Net `0,4`, MKT `20`)* | `101,10` | **`101,10`** | `101,10` | `28,6%` | Mặt bằng riêng = `21,2%` |
| **OpEx mới (`08c`: A+B+C+D)** *(POS/meInvoice, Tiêu hao + Đá ròng, Bảo trì, Pháp lý)* | `7,90` | **`15,03`** | `25,55` | `4,3%` | Đã trừ đá pha chế COGS; không gồm phí thẻ % |
| *Cộng Tổng OpEx tiền mặt* | *`109,00`* | ***`116,13`*** | *`126,65`* | *`32,9%`* | *Bỏ take-away sáng: `-0,12 / -0,30 / -0,75 tr`* |
| **Lương Gross 9 Full-time** *(GM 21, HB 15, BT 11, Barista 6, Toàn 8, Thế Anh 8, Trà My 8, Cashier 8, Khanh FT 8,5)* | `93,50` | **`93,50`** | `93,50` | `26,5%` | Không phụ cấp ăn/xe (`0 đ`); Trà My nghỉ bù (`-1,5 tr` OT) |
| **Lương Part-time (`25.000 đ/h`)** *(`80 / 112 / 144 h/th`)* | `2,00` | **`2,80`** | `3,60` | `0,8%` | Cảnh báo: dưới sàn giờ Vùng I 2026 `25.500 đ/h` (`+56k/th` tại `112h`) |
| **BHXH/BHYT/BHTN `21,5%` + KPCĐ `2,0%`** *(trên sàn Vùng I `5,310 tr × 9`)* | `11,23` | **`11,23`** | `11,23` | `3,2%` | `NĐ 293/2025` + `NĐ 105/2026` (`Base A` bỏ KPCĐ: `10,27 tr`) |
| *Cộng Quỹ lương cố định (`Base B`, chưa T13)* | *`106,73`* | ***`107,53`*** | *`108,33`* | *`30,4%`* | *Với thưởng T13 `1/12` (`+7,79 tr`): **`Base D = 115,32 tr`*** |
| **Cát-xê DJ & Live Band (`~13 đêm/tháng = 4,3333 × 3`)** | `36,83` | **`60,67`** | `97,50` | `17,2%` | *Ultra-lean/community: `28,60 tr`; PIT 10% gross-up: `+6,74 tr`* |
| **TỔNG ĐỊNH PHÍ TIỀN MẶT (`Fixed Cash` → tính `EBITDA = 0`)** | **`252,57`** | **`284,32`** | **`332,48`** | `80,4%` | `9,71 / 10,94 / 12,79 tr/ngày` *(+T13: `292,11 tr` Base)* |
| **Khấu hao D&A `36m SL` (`0%` thanh lý)** | `51,40` | **`69,16`** | `94,07` | `19,6%` | *Hybrid D&A: `38,36 / 53,26 / 73,50 tr`* |
| **TỔNG ĐỊNH PHÍ TÍNH EBIT (`Fixed EBIT`, `36m SL`)** | **`303,97`** | **`353,48`** | **`426,55`** | **`100,0%`** | **`11,69 / 13,60 / 16,41 tr/ngày`** *(+T13: `361,27 tr` Base)* |
| *Tham chiếu: Fixed EBIT theo Hybrid D&A (`53,26 tr`)* | *`290,92`* | *`337,58`* | *`405,97`* | — | *`11,19 / 12,98 / 15,61 tr/ngày`* |
| *Tham chiếu: Fixed EBIT theo chuẩn `AGENTS.md 1,30×` (`124,19 tr`)* | — | *`370,15`* | — | — | *`+16,66 tr/th` so với `Base B` (nếu đóng BHXH full gross + T13)* |

---

## 5. Tổng Hợp Biến Phí (`Variable %` Trên Net Sales)

Đã kiểm chứng lại `107/107` SKU từ [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv) (`0` NaN, `0` số âm, khớp `100%` với `08d`).

| Kịch bản COGS (`08d`, giá lẻ VN + 4P's bán lẻ + `50 ml` pour) | `A. Cafe-Heavy` | **`B. Balanced`** | `C. Night Bar` | `D. Food/Apero` | Ghi chú |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **No Promo** *(`0% GH`, `0% HH`)* | `27,52%` | `30,02%` | `30,18%` | `34,73%` | Sàn giá vốn *(B2B `B`: `25,78%`)* |
| **Moderate — `HH 2 GLS Torre`** *(`25% GH`, `5% HH`)* | `30,08%` | **`32,60%`** | `32,87%` | `36,86%` | **COGS Base Case** *(B2B `B`: `27,72%`)* |
| **Heavy — `HH 2 GLS Torre`** *(`45% GH`, `10% HH`)* | `32,45%` | `34,95%` | `35,30%` | `38,83%` | Căng nếu bán khuyến mãi dày *(B2B `B`: `29,46%`)* |
| **Heavy — `HH 1 BTL Torre`** *(`45% GH`, `10% HH`)* | `37,42%` | `39,92%` | `40,27%` | `43,80%` | Stress test combo lỗ gộp *(B2B `B`: `33,68%`)* |
| **Heavy — `HH 1 BTL Veuve`** *(`45% GH`, `10% HH`)* | `43,03%` | `45,53%` | `45,88%` | `49,41%` | Cực đoan (lỗ `-306k` đến `-351k`/combo) |

**Cộng biến phí thanh toán & quy tắc `2% Service Charge` (`08b` + `08c`):**
- **Phí thẻ / QR (`%` trên Tổng Net Sales):** Low **`0,38%`** (`0,375%`) · **Base `0,87%`** (`0,8675%`) · High **`1,48%`**.
- **Chia `2%` Service Charge cho nhân viên:**
  - *Trường hợp 1 (mặc định mô hình, pass-through `TK 3388` ngoài doanh thu menu):* **`+0,00%`** → `Var Base = 32,60% + 0,87% =` **`33,46%`** (`CM = 66,54%`).
  - *Trường hợp 2 (SC nằm trong `Net Sales` `TK 5113`, hoặc trích `2%` từ giá bán menu):* **`+2,00%`** → `Var Base =` **`35,46%`** (`CM = 64,54%`).

---

## 6. Kết Quả Đảo Ngược Ngưỡng Doanh Thu (`R = Fixed ÷ (1 − Var% − Target_EBIT%)`)

### 6.1. Cầu nối thay đổi từ bản cũ `05` → bản mới `08 v2.0` (Hòa vốn `EBIT = 0`)

| Bước điều chỉnh (trên nền kịch bản `B. Balanced`) | Ngưỡng `EBIT = 0` *(tr/th)* | Biến động so với bước trước | Nguyên nhân chính |
| :--- | :---: | :---: | :--- |
| Bản cũ **`05`** *(`COGS 25%`, `~2 tỷ`, Loaded `1,30×`, thiếu DJ & OpEx)* | `378,02` | — | Điểm xuất phát |
| → Ghi đè quỹ lương (`Barista 6`, `Trà My 8`, `PT 25k`, `BHXH V1 23,5%`, chưa T13) | `352,25` | **`-25,77`** | Giảm `19,33 tr` định phí lương (`126,86 → 107,53`) |
| → Cộng OpEx bổ sung (`08c`: CukCuk, đá ròng, tiêu hao, bảo trì, pháp lý) | `372,28` | **`+20,03`** | Tăng `+15,03 tr` định phí tiền mặt |
| → Cộng cát-xê DJ & Live Band (`08b`: ~13 đêm/tháng) | `453,17` | **`+80,89`** | **Tác nhân lớn nhất** (`+60,67 tr` định phí) |
| → Cập nhật CapEx v2 D&A `36m SL` (`08a`: `2,49 tỷ ÷ 36`) | `471,31` | **`+18,14`** | Tăng `+13,60 tr` khấu hao (`55,56 → 69,16`) |
| → Thay `COGS 25%` bằng recipe `v2` No Promo (`30,02%`) | `505,12` | **`+33,81`** | `50 ml` pour + Pizza 4P's lẻ + Wine/Junbucha biên thấp |
| → Cộng khuyến mãi Moderate (`25% GH 2+1` + `5% HH 2 GLS Torre` → `32,60%`) | `524,43` | **`+19,31`** | Chiết khấu `GH` & `HH` đẩy COGS `+2,58 pp` |
| → Cộng phí quẹt thẻ/QR (`08c`: `0,87%` Net Sales) | **`531,27`** | **`+6,84`** | Tỷ trọng thẻ `40%` (khách expat/du lịch cao) |
| **Tổng chênh lệch `05` → `08 v2.0`** | **`531,27`** | **`+153,25` (`+40,5%`)** | — |

### 6.2. Báo cáo P&L chi tiết tại 5 ngưỡng mục tiêu — **Base v2.0** (triệu VNĐ/tháng)

| Dòng P&L | `EBITDA = 0` | **`EBIT = 0`** | `EBIT = 10%` | `EBIT = 15%` | `EBIT = 20%` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Doanh thu thuần (`Net Sales`)** | **`427,33`** | **`531,27`** | **`625,24`** | **`685,90`** | **`759,60`** |
| *DT thuần bình quân / ngày (`÷26`)* | *`16,44`* | ***`20,43`*** | *`24,05`* | *`26,38`* | *`29,22`* |
| Giá vốn hàng bán (`COGS 32,60%`) | `(139,30)` | `(173,18)` | `(203,81)` | `(223,59)` | `(247,61)` |
| **Lãi gộp (`Gross Profit`, `67,4%`)** | **`288,03`** | **`358,09`** | **`421,43`** | **`462,32`** | **`511,99`** |
| Phí thẻ / QR (`0,87%`) | `(3,71)` | `(4,61)` | `(5,42)` | `(5,95)` | `(6,59)` |
| OpEx tiền mặt (`08c` + `101,10`) | `(116,13)` | `(116,13)` | `(116,13)` | `(116,13)` | `(116,13)` |
| Quỹ lương nhân sự (`Base B`) | `(107,53)` | `(107,53)` | `(107,53)` | `(107,53)` | `(107,53)` |
| Cát-xê DJ & Live Band (`~13 đêm`) | `(60,67)` | `(60,67)` | `(60,67)` | `(60,67)` | `(60,67)` |
| **EBITDA** | **`0,00` (`0,0%`)** | **`69,16` (`13,0%`)** | **`131,68` (`21,1%`)** | **`172,05` (`25,1%`)** | **`221,08` (`29,1%`)** |
| Khấu hao D&A (`36m SL`, `0%` res) | `(69,16)` | `(69,16)` | `(69,16)` | `(69,16)` | `(69,16)` |
| **EBIT (Lợi nhuận hoạt động)** | **`(69,16)` (`-16,2%`)** | **`0,00` (`0,0%`)** | **`62,52` (`10,0%`)** | **`102,89` (`15,0%`)** | **`151,92` (`20,0%`)** |
| Thuế TNDN ước tính (`CIT 20%`) | `0,00` | `0,00` | `(12,50)` | `(20,58)` | `(30,38)` |
| **Lợi nhuận ròng sau thuế (`NP`)** | `(69,16)` | `0,00` | `50,02` | `82,31` | `121,54` |
| **Dòng tiền sau thuế (`ATCF = NP + D&A`)** | **`0,00`** | **`69,16`** | **`119,18`** | **`151,47`** | **`190,70`** |
| **Prime Cost (`COGS + Staff`)** | `57,8%` | **`52,8%`** | `49,8%` | `48,3%` | `46,8%` |
| **All-in Prime Cost (`+ Artist`)** | `72,0%` | **`64,3%`** | `59,5%` | `57,1%` | `54,7%` |
| **Hoàn vốn `2.768,49 tr` (Pre / Post CIT)** | ∞ | `40,0 / 40,0 th` | `21,0 / 23,2 th` | `16,1 / 18,3 th` | `12,5 / 14,5 th` |
| *Hoàn vốn `2.828,49 tr` (+`60 tr` kho F&B, Post CIT)* | ∞ | *`40,9 th`* | *`23,7 th`* | *`18,7 th`* | *`14,8 th`* |

### 6.3. So sánh các biến thể cấu trúc chi phí & hạch toán (nền `B` Mod `2 GLS`, `32,60%` COGS)

| Biến thể cấu trúc | `FC` / `FE` *(tr)* | `Var%` | `EBITDA = 0` | **`EBIT = 0`** *(ngày)* | `EBIT = 10%` | `EBIT = 15%` | `EBIT = 20%` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Base v2.0** *(`36m SL`, `Base B`, SC ngoài DT)* | `284,32 / 353,48` | `33,46%` | `427,33` | **`531,27`** *(`20,43`)* | `625,24` | `685,90` | `759,60` |
| **+ `2% SC` nằm trong Net Sales** *(Case 2)* | `284,32 / 353,48` | `35,46%` | `440,57` | **`547,74`** *(`21,07`)* | `648,17` | `713,60` | `793,71` |
| **+ Lương tháng 13 (`Base D`)** *(`+7,79 tr`)* | `292,11 / 361,27` | `33,46%` | `439,04` | **`542,98`** *(`20,88`)* | `639,02` | `701,02` | `776,35` |
| **+ Cả `T13` lẫn `2% SC` trong DT** | `292,11 / 361,27` | `35,46%` | `452,64` | **`559,81`** *(`21,53`)* | `662,46` | `729,33` | `811,21` |
| **+ Chuẩn `AGENTS.md 1,30×`** *(`124,19 tr` lương)* | `300,99 / 370,15` | `33,46%` | `452,37` | **`556,32`** *(`21,40`)* | `654,72` | `718,24` | `795,41` |
| **Hybrid D&A** *(`53,26 tr`, có thanh lý `C–F`)* | `284,32 / 337,58` | `33,46%` | `427,33` | **`507,38`** *(`19,51`)* | `597,12` | `655,06` | `725,44` |
| **Artist Ultra-lean** *(`28,60 tr`, giảm `-32,07 tr`)* | `252,26 / 321,42` | `33,46%` | `379,13` | **`483,08`** *(`18,58`)* | `568,52` | `623,67` | `690,70` |
| **+ Artist PIT `10%` gross-up** *(`+6,74 tr`)* | `291,06 / 360,22` | `33,46%` | `437,46` | **`541,40`** *(`20,82`)* | — | — | — |
| **Trừ DJ Mixer suy luận** *(`-35 tr` CapEx)* | `284,32 / 352,51` | `33,46%` | `427,33` | **`529,81`** *(`20,38`)* | — | — | — |

### 6.4. Độ nhạy **Cost Low / Base / High** & **Kịch bản hợp nhất (Integrated)**

| Kịch bản | `FE` *(tr)* | `COGS%` | `Card%` | `EBITDA = 0` | **`EBIT = 0`** *(ngày)* | `EBIT = 10%` | `EBIT = 15%` | `EBIT = 20%` | `PC_all @ BE` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| *Thuần Cost Low* *(cố định COGS `32,60%`, Card `0,87%`)* | `303,97` | `32,60%` | `0,87%` | `379,60` | **`456,85`** *(`17,57`)* | `537,66` | `589,82` | `653,20` | `64,0%` |
| *Thuần Cost Base* *(như mục 6.2)* | `353,48` | `32,60%` | `0,87%` | `427,33` | **`531,27`** *(`20,43`)* | `625,24` | `685,90` | `759,60` | `64,3%` |
| *Thuần Cost High* *(cố định COGS `32,60%`, Card `0,87%`)* | `426,55` | `32,60%` | `0,87%` | `499,70` | **`641,08`** *(`24,66`)* | `754,48` | `827,68` | `916,61` | `64,7%` |
| **Hợp nhất `LOW-B2B`** *(Cost Low + NoPromo B2B + Card `0,38%`)* | `303,97` | `25,78%` | `0,38%` | `342,04` | **`411,65`** *(`15,83`)* | `476,13` | `516,59` | `564,56` | `60,7%` |
| **Hợp nhất `LOW`** *(Cost Low + NoPromo lẻ + Card `0,38%`)* | `303,97` | `30,02%` | `0,38%` | `362,86` | **`436,70`** *(`16,80`)* | `509,97` | `556,67` | `612,78` | `62,9%` |
| **Hợp nhất `BASE`** *(Cost Base + Mod `2 GLS` + Card `0,87%`)* | `353,48` | `32,60%` | `0,87%` | `427,33` | **`531,27`** *(`20,43`)* | `625,24` | `685,90` | `759,60` | `64,3%` |
| **Hợp nhất `HIGH`** *(Cost High + Heavy `2 GLS` + Card `1,48%`)* | `426,55` | `34,95%` | `1,48%` | `523,01` | **`670,99`** *(`25,81`)* | `796,24` | `878,21` | `978,99` | `65,6%` |
| **Hợp nhất `STRESS`** *(Cost High + Heavy `1 BTL Torre` + Card `1,48%`)* | `426,55` | `39,92%` | `1,48%` | `567,33` | **`727,85`** *(`27,99`)* | `877,61` | `978,24` | `1.104,95` | `68,2%` |

*(Ghi chú Cash Payback tại `EBIT=15%`: `LOW 15,0/17,1 th`, `BASE 16,1/18,3 th`, `HIGH 16,4/18,6 th`, `STRESS 15,4/17,5 th` — Pre/Post CIT trên `Upfront Cash` tương ứng `2.024 / 2.768 / 3.709 tr`.)*

### 6.5. Độ nhạy **B2B (`-15%` rượu / `-30%` Apero)** & **Khuyến mãi (`HH 450k++` / `GH 2+1`)** *(giữ Cost Base `353,48`, Card `0,87%`)*

| Kịch bản Mix `B. Balanced` | `COGS%` | `EBITDA = 0` | **`EBIT = 0`** *(ngày)* | `EBIT = 10%` | `EBIT = 15%` | `EBIT = 20%` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **No Promo — lẻ** | `30,02%` | `411,39` | **`511,46`** *(`19,67`)* | `597,99` | `653,24` | `719,75` |
| **No Promo — B2B** | `25,78%` | `387,63` | **`481,92`** *(`18,54`)* | `558,00` | `605,81` | `662,59` |
| **Mod `2 GLS Torre` — lẻ** *(Base)* | `32,60%` | `427,33` | **`531,27`** *(`20,43`)* | `625,24` | `685,90` | `759,60` |
| **Mod `2 GLS Torre` — nền `50 ml` (nhạy)** | `33,03%` | `430,11` | **`534,74`** *(`20,57`)* | `630,05` | `691,69` | `766,71` |
| **Mod `2 GLS Torre` — B2B** | `27,72%` | `398,14` | **`494,98`** *(`19,04`)* | `575,58` | `626,59` | `687,53` |
| **Mod `1 BTL Torre` — lẻ** | `35,08%` | `443,89` | **`551,87`** *(`21,23`)* | `653,97` | `720,63` | `802,42` |
| **Heavy `2 GLS Torre` — lẻ** | `34,95%` | `442,99` | **`550,75`** *(`21,18`)* | `652,39` | `718,72` | `800,05` |
| **Heavy `2 GLS Torre` — B2B** | `29,46%` | `408,09` | **`507,36`** *(`19,51`)* | `592,38` | `646,56` | `711,65` |
| **Heavy `1 BTL Torre` — lẻ** *(cảnh báo đỏ)* | `39,92%` | `480,15` | **`596,94`** *(`22,96`)* | `718,23` | `799,45` | `901,38` |
| **Heavy `1 BTL Torre` — B2B** | `33,68%` | `434,42` | **`540,08`** *(`20,77`)* | `637,49` | `700,67` | `777,75` |
| **Heavy `1 BTL Veuve` — lẻ** *(cực đoan)* | `45,53%` | `530,41` | **`659,42`** *(`25,36`)* | `810,65` | `915,65` | `1.051,89` |

### 6.6. Độ nhạy theo cơ cấu thực đơn `A / B / C / D` *(Cost Base `353,48`, Card `0,87%`, giá lẻ)*

| Mức khuyến mãi | `A. Cafe-Heavy` *(BE / EBIT 15%)* | **`B. Balanced`** *(BE / EBIT 15%)* | `C. Night Bar` *(BE / EBIT 15%)* | `D. Food & Apero` *(BE / EBIT 15%)* |
| :--- | :---: | :---: | :---: | :---: |
| **No Promo** | `27,52%` → **`493,6` / `624,4`** | `30,02%` → **`511,5` / `653,2`** | `30,18%` → **`512,6` / `655,2`** | `34,73%` → **`548,9` / `715,5`** |
| **Mod `2 GLS Torre`** | `30,08%` → **`511,9` / `653,9`** | `32,60%` → **`531,3` / `685,9`** | `32,87%` → **`533,5` / `689,6`** | `36,86%` → **`567,7` / `747,8`** |
| **Heavy `2 GLS Torre`** | `32,45%` → **`530,1` / `683,9`** | `34,95%` → **`550,7` / `718,7`** | `35,30%` → **`553,8` / `723,9`** | `38,83%` → **`586,2` / `780,3`** |
| **Heavy `1 BTL Torre`** | `37,42%` → **`572,8` / `756,7`** | `39,92%` → **`596,9` / `799,4`** | `40,27%` → **`600,5` / `805,8`** | `43,80%` → **`638,8` / `876,4`** |

---

## 7. Doanh Thu Cần Thiết Để **Hoàn Vốn Tiền Mặt** (`24 tháng` & `36 tháng`, Base v2.0)

*Công thức sau thuế TNDN `20%` (khi `EBIT > 0`): `0,80 × EBITDA + 0,20 × D&A = Upfront ÷ N` → `EBITDA_req = (Upfront ÷ N − 0,20 × D&A) ÷ 0,80`.*

| Cơ sở tiền mặt cần thu hồi (`Base`, `FC = 284,32`, `D&A = 69,16`, `CM = 66,54%`) | Mục tiêu **`24 tháng`** *(Pre / Post CIT)* | Mục tiêu **`36 tháng`** *(Pre / Post CIT)* |
| :--- | :---: | :---: |
| **`2.768,49 tr`** *(CapEx + Cọc `225` + Đĩa `53,75`, chưa F&B)* | **`600,70`** / **`618,06 tr/th`** *(`23,10 / 23,77`/ngày)* | **`542,91`** / **`545,82 tr/th`** *(`20,88 / 20,99`/ngày)* |
| **`2.828,49 tr`** *(cộng thêm `60 tr` kho rượu/F&B đầu kỳ)* | `604,46` / **`622,75 tr/th`** *(`23,25 / 23,95`/ngày)* | `545,41` / **`548,95 tr/th`** *(`20,98 / 21,11`/ngày)* |
| **`1.917,42 tr`** *(ròng sau khi thu hồi cọc + đĩa + thanh lý `C–F` `572,32`)* | `547,40` / **`551,44 tr/th`** *(`21,05 / 21,21`/ngày)* | `507,38` / **`507,38 tr/th`** *(`19,51`/ngày; `EBIT < 0`, CIT `0`)* |

---

## 8. Kiểm Tra Thực Tế Theo Sức Chứa Vật Lý, `AOV` & `RevPASH`

Dựa trên [`00-business-model-and-sources.md`](./00-business-model-and-sources.md) và [`03-online-field-research-and-gaps.md`](./03-online-field-research-and-gaps.md):
- **Giờ mở cửa bình quân:** T3, T4, CN `15h` (`09:00–24:00`) + T5, T6, T7 `16h` (`09:00–01:00`) → **`15,5 giờ/ngày`**.
- **Sức chứa khai thác:** **`10` ghế Café trệt + Sound Lab `30` ngồi / `50` đứng** (Terrace chưa có đèn/nước bán hàng; `T3/T4` không đón khách lẻ). Tổng quy đổi: **`40` chỗ ngồi** (hay **`60` khách đứng tối đa** nếu lấp đầy cả trệt + Sound Lab).
- **Mỏ neo `AOV` đã có chứng cứ:** 2 review Google Maps tự khai `200–300k` và `300–400k/người`; Eventbrite T6/T7 đặt `min spend 350k/người`. *(Lời tự khai `600–700k` trên Znews chưa có bill kiểm chứng.)*

### 8.1. Quy đổi số khách / ngày (tổng toàn ngày) & `RevPASH` tại các ngưỡng Base

| Ngưỡng mục tiêu (`Base`) | DT / ngày *(tr)* | Khách/ngày **`@250k`** | Khách/ngày **`@300k`** | Khách/ngày **`@350k`** | Khách/ngày **`@450k`** | `RevPASH` *(`40` ghế × `15,5h`)* | `RevPASH` *(`60` khách × `15,5h`)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`EBITDA = 0`** (`427,33 tr`) | `16,44` | `65,7` | `54,8` | `47,0` | `36,5` | `26,5k`/ghế/h | `17,7k`/kh/h |
| **`EBIT = 0`** (`531,27 tr`) | **`20,43`** | `81,7` | **`68,1`** | **`58,4`** | **`45,4`** | **`33,0k`/ghế/h** | `22,0k`/kh/h |
| **`EBIT = 10%`** (`625,24 tr`) | `24,05` | `96,2` | `80,2` | `68,7` | `53,4` | `38,8k`/ghế/h | `25,9k`/kh/h |
| **`EBIT = 15%`** (`685,90 tr`) | `26,38` | `105,5` | `87,9` | `75,4` | `58,6` | `42,5k`/ghế/h | `28,4k`/kh/h |
| **`EBIT = 20%`** (`759,60 tr`) | `29,22` | `116,9` | `97,4` | `83,5` | `64,9` | `47,1k`/ghế/h | `31,4k`/kh/h |

### 8.2. Kiểm tra **phân bổ ngày thường vs đêm event** (ràng buộc nút cổ chai thật)

Giả định **Café ban ngày** thực tế ở mức lấp đầy `~20%` (`~15 khách/ngày × 80k = 1,2 tr/ngày = 31,2 tr/th`), phần doanh thu còn lại dồn vào 26 buổi tối với trọng số `T3/T5/CN = 0,5×`, `T4 Live = 1,0×`, `T6/T7 DJ = 1,8×`:

| Ngưỡng mục tiêu | Café ngày *(`26 × 1,2 tr`)* | 13 tối thường (`T3/T5/CN`) | 4,33 tối `T4` *(Live Band)* | 8,67 tối `T6/T7` *(DJ Night)* | Đánh giá tính khả thi so với trần `50 × 350k = 17,5 tr/lượt` |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`EBITDA = 0`** (`427,3 tr`) | `31,2 tr` | `7,5 tr/tối` (`25` kh `@300k`) | `15,0 tr/tối` (`43` kh `@350k`) | **`27,0 tr/tối`** (`77` kh `@350k` / `60` kh `@450k`) | Sát trần `1,5×` vòng quay đứng + phải bán thêm chai |
| **`EBIT = 0`** (`531,3 tr`) | `31,2 tr` | `9,5 tr/tối` (`32` kh `@300k`) | `18,9 tr/tối` (`54` kh `@350k`) | **`34,1 tr/tối`** (`97` kh `@350k` / `76` kh `@450k`) | **Vượt trần 1 lượt thuần cocktail** — bắt buộc có **Bottle Service / Private Hire** |
| **`EBIT = 15%`** (`685,9 tr`) | `31,2 tr` | `12,4 tr/tối` (`41` kh `@300k`) | `24,8 tr/tối` (`71` kh `@350k`) | **`44,6 tr/tối`** (`127` kh `@350k` / `99` kh `@450k`) | **Không khả thi thuần khách lẻ** ở sức chứa hiện tại |

**Thử nghiệm cấu trúc cứu cánh có `Private Hire` + `Bottle Service`:**  
Giả sử CUR8 chốt đều **`2` thương vụ Private Hire/Brand Activation × `40 tr` = `80,0 tr/th`**, Café/vinyl/studio nâng lên `1,5 tr/ngày = 39,0 tr/th`, T6/T7 đạt `27 tr/đêm` *(vd. `40` khách `@350k` + `4` chai `@3,25 tr`)* và T4 đạt `14 tr/đêm`:
- Để hòa vốn **`EBIT = 0` (`531,27 tr`)**: 13 tối thường (`T3/T5/CN`) chỉ cần **`9,05 tr/đêm`** (`30` khách `@300k`) — **khả thi hơn rõ rệt**.
- Để đạt **`EBIT = 15%` (`685,90 tr`)**: 13 tối thường vẫn phải đạt **`20,94 tr/đêm`** (`70` khách `@300k`) — cho thấy muốn đạt biên `15%`, CUR8 cần thêm **tối thiểu `3–4` buyout/tháng**, **nâng doanh thu `Bottle Service` cuối tuần**, hoặc **cắt `~25–35 tr/th` định phí DJ/Band & chuyển `B2B`**.

---

## 9. Đòn Bẩy Hành Động & Thứ Tự Kiểm Tra Thực Địa (Channel Check)

1. **Ưu tiên số 1 — Chặn rò rỉ biên lợi nhuận khuyến mãi (`08d`):**
   - Kiểm tra ngay điều kiện **`Happy Hour 450k++`** (`2 ly` hay `1 chai`; loại trừ `Veuve Guillot` và `Bò Kho` nếu là combo mồi).
   - Giới hạn **`Aperol Spritz` (`66,6%` COGS khi `2+1`)**, **`STONE FREE` (`59,1%` / `69,4%` nếu nền `50 ml`)** và kiểm soát định lượng rót `Monkey 47` (`58,4%` ở `50 ml`, chai `500 ml`).
2. **Ưu tiên số 2 — Chốt giá `B2B` & cấu trúc `APERO`:** Chuyển từ giá bán lẻ sang chiết khấu `-15%` rượu/vang & `-30%` Apero đông lạnh giúp hạ hòa vốn Base **`-36,29 tr/tháng`** (`531,27 → 494,98 tr`).
3. **Ưu tiên số 3 — Đối soát ROI lịch diễn Thứ 4 (`Live Band`):** Phí `5,5 tr` cho đêm Free Entry không min spend cần thêm **`+8,27 tr` doanh thu ròng** (`24` khách `@350k`) chỉ để bù phí ban nhạc. Kiểm thử áp `min spend 250–300k` hoặc đổi mô hình cộng đồng/duo (`2,8–3,5 tr`) để hạ BE xuống **`483–505 tr`**.
4. **Ưu tiên số 4 — Thu thập `1` bill nhiệt + sổ quỹ tháng gần nhất để khóa 5 ẩn số:** (a) tên POS thực tế & `% VAT / % SC` (`TK 3388` hay `TK 5113`), (b) tỷ trọng thẻ/QR thật, (c) lương hợp đồng vs thực nhận & tuân thủ sàn giờ PT **`25.500 đ/h`**, (d) hóa đơn CapEx Eigh-T + tỷ lệ loa/đĩa là tài sản cá nhân chủ quán, (e) số bao đá thực giao/ngày và lý do chênh `7` dàn lạnh vs `6` cục nóng Terrace.
