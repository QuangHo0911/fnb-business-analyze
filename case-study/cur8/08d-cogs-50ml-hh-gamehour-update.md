# Cập Nhật Mô Hình Recipe COGS v2 (`50 ml` Pour, Happy Hour `450k++` & Game Hour `2+1`): CUR8 Saigon

**Ngày cập nhật:** 28/12/2026 *(v2.0 — áp dụng đầy đủ các tham số chốt của người dùng trên nền [`06-ingredient-inventory-and-market-prices.md`](./06-ingredient-inventory-and-market-prices.md) và [`07-full-menu-recipe-cogs-and-mix.md`](./07-full-menu-recipe-cogs-and-mix.md))*  
**Dữ liệu CSV v2:** [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv) (**107/107 dòng `active`**, 19 cột, `0` ô trống/`NaN`, `0` giá trị âm; giữ nguyên [`data/cur8-recipe-cogs.csv`](./data/cur8-recipe-cogs.csv) bản v1 để đối chiếu lịch sử).

> **Tầng bằng chứng & phạm vi mô hình:**
> - **`[T1: Fact]`**: Giá niêm yết trên 7 trang menu gốc (chưa VAT & SC), định lượng chuẩn IBA cho Classic Cocktail (`iba-world.com`), khung giờ & cơ chế khuyến mãi xác nhận từ người dùng (`Happy Hour 17:00–19:00` combo `450k++` Wine & Pizza; `Game Hour 20:00–22:00` mua 2 tặng 1 Classic & Signature mọi ngày mở cửa T3–CN).
> - **`[T2: Proxy]`**: Giá bán lẻ/B2B thị trường Việt Nam đã kiểm chứng tại `06` và `07` (giữ nguyên giá bán lẻ đông lạnh **Pizza 4P's** cho Pizzetta/Pasta). Không mô hình hóa hay trích dẫn hóa đơn nhà cung cấp chưa kiểm chứng.
> - **`[T3: Assumption]`**: Tỷ trọng doanh thu 15 danh mục (`A/B/C/D`), tỷ lệ thâm nhập khuyến mãi (`Moderate` / `Heavy`), chiết khấu sỉ `B2B` (`-15%` rượu/vang, `-30%` Apero đông lạnh) và phạm vi chi tiết của combo `450k++` (`2 ly` vs `1 chai`).

---

## 1. Xác Nhận 6 Tham Số Khóa Cứng (Overrides Từ `v1.2` → `v2.0`)

| # | Hạng mục | Quy ước `v2.0` | Trạng thái & kiểm toán số liệu |
| :-: | :--- | :--- | :--- |
| 1 | **Pizza & Pasta (`APERO`)** | Giữ **giá bán lẻ đông lạnh Pizza 4P's**; `B2B -30%` chỉ ở cột độ nhạy | `Margherita`: **`130,68k`** (`235k`, `55,6%`); `Spicy Sausage`: **`142,02k`** (`260k`, `54,6%`); `Bò Kho`: **`176,04k`** (`295k`, `59,7%`); 4 món `Pasta`: **`143,10k`** (`195–205k`, `69,8%–73,4%`). |
| 2 | **Nguồn cung giá vốn** | Chỉ dùng đơn giá thị trường VN công khai tại `06` & `07` | Đã loại bỏ hoàn toàn các tham chiếu hóa đơn chưa xác thực khỏi bảng dữ liệu và thuyết minh v2. |
| 3 | **Định lượng rượu rót (`Spirit Pour`)** | **`50 ml`** *(tăng từ `45 ml`, `+11,1%` lượng rượu)* | Đã cập nhật toàn bộ **16 SKU `Straight Pour`** lên `50 ml` (Mục 2). Đồng thời tách cột độ nhạy **`cogs_if_base50ml_k`** nếu 6 món Signature/Classic có rượu nền `< 50 ml` cũng tăng lên `50 ml`. |
| 4 | **Rượu vang theo ly (`Wine GLS`)** | **`150 ml`** (`5 ly / chai 750 ml`) | Giữ nguyên và xác nhận khớp: `Torre Oria SB/CS` = **`74,50k`** (`43,8%`), `Veuve Guillot Brut` = **`125,00k`** (`73,5%`). |
| 5 | **Tonic** | **`Schweppes Tonic`** (`177,5k / 24 × 320 ml` = **`7,40k/lon`**), **không dùng Fever-Tree** | Xác nhận `Coke / Sprite / Tonic / Ginger Ale` (`50k`): `(7,92 + 7,92 + 7,40 + 8,44) ÷ 4` = **`7,92k/lon`** (**`15,8%`**). `Espresso Tonic` (`85k`): `19g` café (`3,71k`) + `140 ml Schweppes` (`3,24k`) + `150g` đá (`0,23k`) + vỏ cam (`0,32k`) = **`7,49k`** (**`8,8%`**); *nếu khui nguyên lon `320 ml`/ly không tái sử dụng*: `11,65k` (**`13,7%`**). *(Đối chiếu: nếu dùng Fever-Tree `~46k/200 ml`, riêng lon tonic bán `50k` đã thành `92%` COGS.)* |
| 6 | **Hạt cà phê & sữa tươi** | Hạt **`195k/kg`** · Sữa mặc định **`Dalatmilk`** **`41,2k/L`** (`435k ÷ (48 × 220 ml)`) | Kiểm toán lại 12/12 món `Coffee & Tea` đều khớp đúng `195k/kg` (`Espresso 19g = 3,71k`) và `41,193k/L` `Dalatmilk` (`Latte 220 ml = 12,77k`, `17,0%`; nếu dùng `Meiji 52,59k/L` sẽ nhảy lên `15,28k`, `20,4%`). **`Meiji Milk`** chỉ dùng cho Add-on `+ Meiji Milk` (`25k`, `180 ml = 9,47k`, `37,9%`). |

*Ghi chú `Bottle Service` mixers:* Bản v1 cộng `33,54k` (4 mixers) + `2,00k` (`1 kg` đá bar) = `35,54k/chai`. Với giá `Schweppes Tonic = 7,40k`, nếu tính thuần 4 lon `Coke/Sprite/Tonic/Ginger Ale` thì chi phí là `31,67k + 2,00k = 33,67k` (`-1,87k/chai`, `-0,08 pp`), còn nếu tính bình quân cả 6 mixer (gồm `Singha Soda 8,96k`, `Red Bull 8,75k`) thì là `32,92k + 2,00k = 34,92k` (`-0,62k/chai`, `-0,02 pp`). Mô hình v2 giữ nguyên `35,54k` để nhất quán bảo thủ với `07`.

---

## 2. Tác Động Nâng Định Lượng Rót Lên `50 ml`

### 2.1. Toàn bộ 16 SKU `Straight Pour` (`50 ml` + `100g` đá bar `0,20k`)

Giá vốn rượu `50 ml` tính trực tiếp từ điểm giữa giá chai tại `06`: `Giá chai ÷ dung tích chai × 50 ml`.

| SKU | Chai *(ml)* | Giá chai *(k)* | Giá bán *(k)* | `v1` `45 ml` *(k / %)* | **Rượu `50 ml`** *(k / %)* | **`v2` tổng `+ đá`** *(k / %)* | `B2B -15%` *(k / %)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Stoli Premium | `700` | `340,0` | `170` | `22,06` (`13,0%`) | `24,29` (`14,3%`) | **`24,49`** (**`14,4%`**) | `20,85` (`12,3%`) |
| Reyka | `700` | `1.040,0` | `190` | `67,06` (`35,3%`) | `74,29` (`39,1%`) | **`74,49`** (**`39,2%`**) | `63,35` (`33,3%`) |
| Lunazul Blanco | `750` | `600,0` | `220` | `36,20` (`16,5%`) | `40,00` (`18,2%`) | **`40,20`** (**`18,3%`**) | `34,20` (`15,6%`) |
| Patrón Reposado | `750` | `1.950,0` | `365` | `117,20` (`32,1%`) | `130,00` (`35,6%`) | **`130,20`** (**`35,7%`**) | `110,70` (`30,3%`) |
| Greenall's | `700` | `402,5` | `170` | `26,07` (`15,3%`) | `28,75` (`16,9%`) | **`28,95`** (**`17,0%`**) | `24,64` (`14,5%`) |
| Hendrick's | `700` | `1.025,0` | `270` | `66,09` (`24,5%`) | `73,21` (`27,1%`) | **`73,41`** (**`27,2%`**) | `62,43` (`23,1%`) |
| Another Hendrick's | `700` | `1.200,0` | `270` | `77,34` (`28,6%`) | `85,71` (`31,7%`) | **`85,91`** (**`31,8%`**) | `73,05` (`27,1%`) |
| **`Monkey 47`** *(chai `500 ml`!)* | **`500`** | `1.750,0` | `300` | `157,70` (`52,6%`) | **`175,00` (`58,3%`)** | **`175,20`** (**`58,4%`**) | **`148,95` (`49,6%`)** |
| Grant's Triple Wood | `700` | `375,0` | `190` | `24,31` (`12,8%`) | `26,79` (`14,1%`) | **`26,99`** (**`14,2%`**) | `22,97` (`12,1%`) |
| Evan Williams Bourbon | `750` | `435,0` | `200` | `26,30` (`13,2%`) | `29,00` (`14,5%`) | **`29,20`** (**`14,6%`**) | `24,85` (`12,4%`) |
| Monkey Shoulder | `700` | `950,0` | `260` | `61,27` (`23,6%`) | `67,86` (`26,1%`) | **`68,06`** (**`26,2%`**) | `57,88` (`22,3%`) |
| Glenfiddich 12 YO | `700` | `1.100,0` | `300` | `70,91` (`23,6%`) | `78,57` (`26,2%`) | **`78,77`** (**`26,3%`**) | `66,98` (`22,3%`) |
| The Balvenie 12 YO | `700` | `1.850,0` | `370` | `119,13` (`32,2%`) | `132,14` (`35,7%`) | **`132,34`** (**`35,8%`**) | `112,52` (`30,4%`) |
| Flor de Caña 4 YO | `700` | `405,0` | `170` | `26,24` (`15,4%`) | `28,93` (`17,0%`) | **`29,13`** (**`17,1%`**) | `24,79` (`14,6%`) |
| Sailor Jerry Spiced | `700` | `692,5` | `200` | `44,72` (`22,4%`) | `49,46` (`24,7%`) | **`49,66`** (**`24,8%`**) | `42,24` (`21,1%`) |
| Flor de Caña 7 YO | `700` | `670,0` | `240` | `43,27` (`18,0%`) | `47,86` (`19,9%`) | **`48,06`** (**`20,0%`**) | `40,88` (`17,0%`) |
| **Trung bình 16 SKU** | — | — | — | **`23,69%`** | **`26,21%`** | **`26,31%`** *(+2,62 pp)* | **`22,38%`** |

*Cảnh báo SKU `Monkey 47`:* Do quy cách chai chỉ **`500 ml`**, một ly rót `50 ml` tiêu thụ **`1/10` chai** (`175,0k` tiền rượu = **`58,3%`** giá bán `300k`; kể cả có đá là `58,4%`). Ngay cả khi có chiết khấu sỉ Horeca `-15%`, giá vốn vẫn chạm `49,6%`.

### 2.2. Độ nhạy nếu 6 món `Signature` / `Classic` cũng tăng rượu nền lên `50 ml`

Trong bản `v2.0 Base`, **8 Classic giữ đúng định lượng IBA** và **4 Signature giữ công thức ước tính v1**; cột `cogs_if_base50ml_k` chỉ phản ánh độ nhạy nếu quầy nâng các công thức có rượu nền `< 50 ml` lên `50 ml`:
- **6 món có điều chỉnh tăng:** `HONEY, I'M OFFLINE` (`+5 ml` Monkey Shoulder = `+6,79k`), `LEAVE ME ALONE` (`+5 ml` Lunazul = `+4,00k`), `STONE FREE` (`+10 ml` Another Hendrick's = `+17,14k`), `Old Fashioned` (`+5 ml` Evan Williams = `+2,90k`), `Whiskey Sour` (`+5 ml` Evan Williams = `+2,90k`), `Mojito` (`+5 ml` Flor de Caña 4 = `+2,89k`).
- **6 món giữ nguyên định lượng:** `Espresso Martini` (đã `50 ml` Stoli), `Margarita` (đã `50 ml` Lunazul), `Caipirinha` (đã `60 ml` Cachaça theo IBA), `Negroni` (`30:30:30` IBA đồng phần), `Aperol Spritz` (`90:60:30` IBA 3:2:1), `JAZZ AFTER DARK` (`30:30:15` phong cách aperitivo không có nền đơn `45 ml`).
- **Hệ quả:** `Signature Cocktail` TB tăng `29,28%` → **`32,11%`** (`+2,83 pp`); `Classic Cocktail` TB tăng `22,22%` → **`22,72%`** (`+0,50 pp`). Nếu cộng thêm Game Hour `2+1`, riêng `STONE FREE` vọt lên **`69,4%`**.

---

## 3. CẢNH BÁO PHÁP Y (PROMO 1): Happy Hour `17:00 – 19:00` — Combo `450k++` Wine & Pizza

**Doanh thu thuần (Net Revenue) mỗi combo:** **`450,00k`** (chưa VAT & SC; ghi chú: ở mức giả định phổ biến Q.1 `5% SC + 8% VAT`, khách thực trả `450 × 1,05 × 1,08 = 510,30k`).

Do chưa có ảnh tờ rơi xác nhận chữ `"Wine"` trong combo là **`2 ly` (`GLS`, `300 ml`)** hay **`1 chai` (`BTL`, `750 ml`)**, bảng dưới kiểm thử **đầy đủ cả 2 phương án** trên 3 dòng rượu nhà (`GLS = 170k`, `BTL = 1.010k`) và cả 3 loại `Pizzetta` (giá bán lẻ Pizza 4P's đông lạnh + cột độ nhạy `B2B`: `-15%` vang, `-30%` Apero).

### 3.1. Phương án A — **`2 ly Wine (150 ml × 2 = 300 ml)` + 1 Pizza** *(giá lẻ cộng lại `575–635k`, giảm **`21,7%–29,1%`**)*

| Tổ hợp Combo `450k++` | Giá niêm yết *(k)* | Giảm giá *(vs menu)* | COGS lẻ *(k)* | **COGS % *(lẻ)*** | Lãi gộp *(k)* | COGS `B2B` *(k)* | `B2B` COGS % |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `2 GLS Torre Oria SB/CS` + `Margherita` | `575` | `21,7%` | `279,68` | **`62,2%`** | `+170,32` | `218,13` | `48,5%` |
| `2 GLS Torre Oria SB/CS` + `Spicy Sausage` | `600` | `25,0%` | `291,02` | **`64,7%`** | `+158,98` | `226,06` | `50,2%` |
| `2 GLS Torre Oria SB/CS` + `Bò Kho` | `635` | `29,1%` | `325,04` | **`72,2%`** | `+124,96` | `249,88` | `55,5%` |
| `2 GLS Veuve Guillot Brut` + `Margherita` | `575` | `21,7%` | `380,68` | **`84,6%`** | `+69,32` | `303,98` | `67,6%` |
| `2 GLS Veuve Guillot Brut` + `Spicy Sausage` | `600` | `25,0%` | `392,02` | **`87,1%`** | `+57,98` | `311,91` | `69,3%` |
| `2 GLS Veuve Guillot Brut` + `Bò Kho` | `635` | `29,1%` | `426,04` | **`94,7%`** | `+23,96` | `335,73` | `74,6%` |
| *TB `2 GLS Torre Oria` + 1 Pizza TB* | *`603,3`* | *`25,4%`* | *`298,58`* | ***`66,35%`*** | *`+151,42`* | *`231,36`* | *`51,41%`* |
| *TB `3 loại vang` + 1 Pizza TB* | *`603,3`* | *`25,4%`* | *`332,25`* | ***`73,83%`*** | *`+117,75`* | *`259,97`* | *`57,77%`* |

### 3.2. Phương án B — **`1 chai Wine (750 ml)` + 1 Pizza** *(giá lẻ cộng lại `1.245–1.305k`, giảm **`63,9%–65,5%`**)*

| Tổ hợp Combo `450k++` | Giá niêm yết *(k)* | Giảm giá *(vs menu)* | COGS lẻ *(k)* | **COGS % *(lẻ)*** | Lãi gộp *(k)* | COGS `B2B` *(k)* | `B2B` COGS % |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `1 BTL Torre Oria SB/CS` + `Margherita` | `1.245` | `63,9%` | `503,18` | **`111,8%`** | **`-53,18`** | `408,10` | `90,7%` |
| `1 BTL Torre Oria SB/CS` + `Spicy Sausage` | `1.270` | `64,6%` | `514,52` | **`114,3%`** | **`-64,52`** | `416,04` | `92,5%` |
| `1 BTL Torre Oria SB/CS` + `Bò Kho` | `1.305` | `65,5%` | `548,54` | **`121,9%`** | **`-98,54`** | `439,85` | `97,7%` |
| `1 BTL Veuve Guillot Brut` + `Margherita` | `1.245` | `63,9%` | `755,68` | **`167,9%`** | **`-305,68`** | `622,73` | `138,4%` |
| `1 BTL Veuve Guillot Brut` + `Spicy Sausage` | `1.270` | `64,6%` | `767,02` | **`170,4%`** | **`-317,02`** | `630,66` | `140,1%` |
| `1 BTL Veuve Guillot Brut` + `Bò Kho` | `1.305` | `65,5%` | `801,04` | **`178,0%`** | **`-351,04`** | `654,48` | `145,4%` |
| *TB `1 BTL Torre Oria` + 1 Pizza TB* | *`1.273,3`* | *`64,7%`* | *`522,08`* | ***`116,02%`*** | ***`-72,08`*** | *`421,33`* | *`93,63%`* |
| *TB `1 BTL Veuve Guillot` + 1 Pizza TB* | *`1.273,3`* | *`64,7%`* | *`774,58`* | ***`172,13%`*** | ***`-324,58`*** | *`635,96`* | *`141,32%`* |

> **Phát hiện pháp y trọng yếu (`[T3: Assumption]` — bắt buộc kiểm tra tại quầy):**
> - Nếu `450k++` thực sự là **`1 chai + 1 Pizza`**, quán **lỗ gộp ngay trên từng combo** (`-53k` đến `-351k`/combo theo giá lẻ; kể cả khi có chiết khấu `B2B`, `Torre Oria` vẫn ngốn **`90,7%–97,7%`** doanh thu — chỉ còn `10k–42k` gánh lương, điện, mặt bằng — còn `Veuve Guillot` lỗ **`-173k` đến `-204k`**). Thậm chí `Botter Spumante` (dù không bán theo ly) cộng `Margherita` cũng lên tới `705,68k` (`156,8%`).
> - Với mức giảm hợp lý **`21,7%–29,1%`**, bản chất vận hành của `450k++` rất nhiều khả năng là **`2 ly house wine (Torre Oria) + 1 Pizzetta`** (`COGS 62,2%–72,2%` lẻ; `48,5%–55,5%` B2B), dùng để lấp đầy khung giờ chết `17:00–19:00`. Nếu quầy cho phép chọn `2 ly Veuve Guillot` hoặc `1 chai` nguyên, đây là **lỗ hổng biên lợi nhuận lớn nhất của toàn bộ menu CUR8**.

---

## 4. Tác Động Promo 2: Game Hour `20:00 – 22:00` (T3–CN) — Mua 2 Tặng 1 Classic & Signature

**Cơ chế toán học chính xác:** Khách trả **`2 × P`**, nhận **`3 × C`** → giá bán hiệu dụng mỗi ly = **`2/3 × P`** (giảm **`33,33%`**) → **`COGS % Game Hour = (3 × C) ÷ (2 × P) = 1,5 × COGS % thường`**.

| Nhóm | Món | Giá thường *(k)* | Giá hiệu dụng `2+1` *(k)* | COGS `v2` *(k)* | Thường % | **`GH 2+1` %** | `B2B` thường / `GH` | Nếu nền `50 ml` thường / `GH` |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Sig | HONEY, I'M OFFLINE | `250` | `166,67` | `73,62` | `29,4%` | **`44,2%`** | `25,3%` / `38,0%` | `32,2%` / `48,2%` |
| Sig | LEAVE ME ALONE | `230` | `153,33` | `50,11` | `21,8%` | **`32,7%`** | `19,0%` / `28,4%` | `23,5%` / `35,3%` |
| Sig | **STONE FREE** | `250` | `166,67` | `98,50` | `39,4%` | **`59,1%`** | `33,8%` / `50,7%` | `46,3%` / **`69,4%`** |
| Sig | JAZZ AFTER DARK | `230` | `153,33` | `60,94` | `26,5%` | **`39,7%`** | `22,8%` / `34,1%` | `26,5%` / `39,7%` |
| Cla | Old Fashioned | `220` | `146,67` | `30,99` | `14,1%` | **`21,1%`** | `12,0%` / `18,1%` | `15,4%` / `23,1%` |
| Cla | Espresso Martini | `220` | `146,67` | `48,94` | `22,2%` | **`33,4%`** | `19,2%` / `28,8%` | `22,2%` / `33,4%` |
| Cla | Caipirinha | `220` | `146,67` | `34,64` | `15,8%` | **`23,6%`** | `13,5%` / `20,3%` | `15,8%` / `23,6%` |
| Cla | Margarita | `220` | `146,67` | `56,57` | `25,7%` | **`38,6%`** | `22,0%` / `33,0%` | `25,7%` / `38,6%` |
| Cla | Whiskey Sour | `220` | `146,67` | `30,36` | `13,8%` | **`20,7%`** | `12,0%` / `18,0%` | `15,1%` / `22,7%` |
| Cla | Mojito | `220` | `146,67` | `31,32` | `14,2%` | **`21,4%`** | `12,5%` / `18,7%` | `15,6%` / `23,3%` |
| Cla | Negroni | `220` | `146,67` | `60,65` | `27,6%` | **`41,4%`** | `23,5%` / `35,2%` | `27,6%` / `41,4%` |
| Cla | **Aperol Spritz** | `250` | `166,67` | `110,94` | `44,4%` | **`66,6%`** | `37,8%` / **`56,7%`** | `44,4%` / **`66,6%`** |

*Ghi chú làm tròn:* `Aperol Spritz` tính chính xác từ `110,94 ÷ 166,6667 = 66,56%` (làm tròn `66,6%`; nếu dùng số làm tròn `110,9` thì ra `66,54%`). Cả 2 món biên thấp nhất khi chạy `2+1` là **`Aperol Spritz` (`66,6%`)** và **`STONE FREE` (`59,1%`)** — riêng `Classic` như `Whiskey Sour` (`20,7%`), `Old Fashioned` (`21,1%`), `Mojito` (`21,4%`) vẫn giữ biên rất tốt trong giờ Game Hour.

---

## 5. Tổng Hợp COGS % Trung Bình Của 16 Danh Mục (`v1.2` → `v2.0`)

*(Trung bình cộng giản đơn theo số SKU trong từng danh mục, tính từ tỷ lệ chưa làm tròn trước khi xuất 2 chữ số thập phân; `Add-on` tách riêng không nằm trong ma trận 15 danh mục `A/B/C/D` giống `07`.)*

| Danh mục | Số SKU | `v1.2` | **`v2.0` *(thường)*** | Min – Max `v2` | `B2B` *(`-15%` rượu / `-30%` Apero)* | Nếu nền `50 ml` | Trong `GH 2+1` *(`v2`)* | `GH 2+1` + `B2B` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Signature Cocktail** | `4` | `29,28%` | **`29,28%`** | `21,8% – 39,4%` | `25,21%` | `32,11%` | **`43,92%`** | `37,82%` |
| **Classic Cocktail** | `8` | `22,22%` | **`22,22%`** | `13,8% – 44,4%` | `19,07%` | `22,72%` | **`33,33%`** | `28,60%` |
| **Mocktail** | `3` | `5,48%` | **`5,48%`** | `4,5% – 7,1%` | `5,48%` | `5,48%` | `5,48%` | `5,48%` |
| **Straight Pour** | `16` | `23,69%` | **`26,31%`** | `14,2% – 58,4%` | `22,38%` | `26,31%` | `26,31%` | `22,38%` |
| **Bottle Service** | `17` | `30,94%` | **`30,94%`** | `21,5% – 46,6%` | `26,51%` | `30,94%` | `30,94%` | `26,51%` |
| **Wine & Bubbles (GLS)** | `3` | `53,73%` | **`53,73%`** | `43,8% – 73,5%` | `45,67%` | `53,73%` | `53,73%` | `45,67%` |
| **Wine & Bubbles (BTL)** | `10` | `38,25%` | **`38,25%`** | `27,7% – 61,9%` | `32,51%` | `38,25%` | `38,25%` | `32,51%` |
| **RTD & Beer** | `4` | `13,95%` | **`13,95%`** | `9,3% – 18,0%` | `13,27%` | `13,95%` | `13,95%` | `13,27%` |
| **Junbucha** | `3` | `65,42%` | **`65,42%`** | `65,4% – 65,4%` | `65,42%` | `65,42%` | `65,42%` | `65,42%` |
| **Food (Apero Pasta)** | `4` | `70,70%` | **`70,70%`** | `69,8% – 73,4%` | `49,49%` | `70,70%` | `70,70%` | `49,49%` |
| **Food (Apero Pizzetta)** | `3` | `56,64%` | **`56,64%`** | `54,6% – 59,7%` | `39,65%` | `56,64%` | `56,64%` | `39,65%` |
| **Bar Bites & Fresh** | `8` | `27,77%` | **`27,77%`** | `13,0% – 44,7%` | `27,77%` | `27,77%` | `27,77%` | `27,77%` |
| **Bakery** | `4` | `35,18%` | **`35,18%`** | `32,0% – 40,0%` | `35,18%` | `35,18%` | `35,18%` | `35,18%` |
| **Juice** | `5` | `24,39%` | **`24,39%`** | `4,8% – 47,7%` | `24,39%` | `24,39%` | `24,39%` | `24,39%` |
| **Coffee & Tea** | `12` | `10,61%` | **`10,61%`** | `2,4% – 17,0%` | `10,61%` | `10,61%` | `10,61%` | `10,61%` |
| **Add-on** | `3` | `33,21%` | **`33,21%`** | `23,2% – 38,6%` | `33,21%` | `33,21%` | `33,21%` | `33,21%` |

*(Ghi chú: Trong giờ Happy Hour `17:00–19:00`, combo `450k++` không áp giá niêm yết từng SKU mà mô hình hóa thành 1 gói doanh thu riêng ở Mục 6 để không đếm trùng.)*

---

## 6. Blended COGS % Qua 4 Kịch Bản Mix (`A/B/C/D`) × 3 Mức Thâm Nhập Khuyến Mãi

Tỷ trọng doanh thu 15 danh mục `A/B/C/D` giữ nguyên từ [`07-full-menu-recipe-cogs-and-mix.md`](./07-full-menu-recipe-cogs-and-mix.md) *(Mục 5, tổng = `100%`)*.

**Công thức pha trộn (không đếm trùng):**
$$\text{Blended COGS\%} = (1 - h) \cdot \sum_{k=1}^{15} w_k \cdot c_k^{(g)} + h \cdot c_{HH}$$
- $h$ = tỷ trọng tổng doanh thu thuần từ **Happy Hour `450k++`** (`0%` / `5%` / `10%`). Phần $(1-h)$ còn lại phân bổ đúng theo mix `A/B/C/D`.
- $g_r$ = tỷ trọng **doanh thu thuần của riêng nhóm Signature + Classic** phát sinh trong **Game Hour `2+1`** (`0%` / `25%` / `45%`), tương đương hệ số nhân COGS% $c_k^{(g)} = c_k \times (1 + 0,5 \cdot g_r)$. *(Quy đổi tương đương sang số lượng ly: `25%` doanh thu `GH` = **`33,3%`** số ly cocktail; `45%` doanh thu `GH` = **`55,1%`** số ly cocktail. Bảng 6.3 bổ sung đối chiếu nếu `25% / 45%` hiểu theo số ly.)*

### 6.1. Mô hình `v2.0 Base` *(giá thị trường VN + Pizza 4P's bán lẻ + `50 ml` Straight Pour)*

| Mức thâm nhập khuyến mãi | `A. Cafe-Heavy` | `B. Balanced Hybrid` | `C. Night Bar-Heavy` | `D. Food & Apero-Strong` |
| :--- | :---: | :---: | :---: | :---: |
| **No promo** *(sàn — `0% GH`, `0% HH`)* | **`27,52%`** | **`30,02%`** | **`30,18%`** | **`34,73%`** |
| **Moderate — `HH 2 GLS Torre Oria`** *(`25% GH`, `5% HH`)* | **`30,08%`** | **`32,60%`** | **`32,87%`** | **`36,86%`** |
| Moderate — `HH 2 GLS 3-wine avg` *(`25% GH`, `5% HH`)* | `30,45%` | `32,97%` | `33,24%` | `37,24%` |
| Moderate — **`HH 1 BTL Torre Oria`** *(`25% GH`, `5% HH`)* | `32,56%` | `35,08%` | `35,35%` | `39,35%` |
| **Heavy — `HH 2 GLS Torre Oria`** *(`45% GH`, `10% HH`)* | **`32,45%`** | **`34,95%`** | **`35,30%`** | **`38,83%`** |
| Heavy — `HH 2 GLS 3-wine avg` *(`45% GH`, `10% HH`)* | `33,20%` | `35,70%` | `36,05%` | `39,58%` |
| Heavy — **`HH 1 BTL Torre Oria`** *(`45% GH`, `10% HH`)* | **`37,42%`** | **`39,92%`** | **`40,27%`** | **`43,80%`** |
| Heavy — **`HH 1 BTL Veuve Guillot`** *(`45% GH`, `10% HH`)* | `43,03%` | `45,53%` | `45,88%` | `49,41%` |

*Biến thiên thuần `v1.2` → `v2.0` (chưa tính promo, do `Straight Pour 45 → 50 ml`):* `A`: `27,4% → 27,52%` (`+0,12 pp`); `B`: `29,8% → 30,02%` (`+0,22 pp`); `C`: `29,9% → 30,18%` (`+0,28 pp`); `D`: `34,6% → 34,73%` (`+0,13 pp`).

### 6.2. Độ nhạy chiết khấu `B2B` *(`-15%` rượu/vang, `-30%` Apero đông lạnh)*

| Mức thâm nhập khuyến mãi (`B2B`) | `A. Cafe-Heavy` | `B. Balanced Hybrid` | `C. Night Bar-Heavy` | `D. Food & Apero-Strong` |
| :--- | :---: | :---: | :---: | :---: |
| **No promo** *(`0% GH`, `0% HH`)* | `24,20%` | `25,78%` | `25,89%` | `28,80%` |
| **Moderate — `HH 2 GLS Torre Oria`** *(`25% GH`, `5% HH`)* | `26,08%` | `27,72%` | `27,93%` | `30,41%` |
| Moderate — `HH 2 GLS 3-wine avg` *(`25% GH`, `5% HH`)* | `26,40%` | `28,04%` | `28,24%` | `30,72%` |
| Moderate — `HH 1 BTL Torre Oria` *(`25% GH`, `5% HH`)* | `28,19%` | `29,83%` | `30,04%` | `32,52%` |
| Moderate — `HH 1 BTL Veuve Guillot` *(`25% GH`, `5% HH`)* | `30,58%` | `32,21%` | `32,42%` | `34,90%` |
| **Heavy — `HH 2 GLS Torre Oria`** *(`45% GH`, `10% HH`)* | `27,82%` | `29,46%` | `29,74%` | `31,87%` |
| Heavy — `HH 2 GLS 3-wine avg` *(`45% GH`, `10% HH`)* | `28,45%` | `30,10%` | `30,37%` | `32,51%` |
| Heavy — `HH 1 BTL Torre Oria` *(`45% GH`, `10% HH`)* | `32,04%` | `33,68%` | `33,96%` | `36,09%` |
| Heavy — `HH 1 BTL Veuve Guillot` *(`45% GH`, `10% HH`)* | `36,81%` | `38,45%` | `38,73%` | `40,86%` |

### 6.3. Độ nhạy phụ: Classic/Signature nền `50 ml` & quy đổi `GH` theo **số lượng ly**

| Biến thể *(trên giá lẻ `v2`, `HH 2 GLS Torre Oria`)* | `A. Cafe-Heavy` | `B. Balanced Hybrid` | `C. Night Bar-Heavy` | `D. Food & Apero-Strong` |
| :--- | :---: | :---: | :---: | :---: |
| Base `50 ml` — No promo *(`0% GH`, `0% HH`)* | `27,86%` | `30,42%` | `30,65%` | `35,03%` |
| Base `50 ml` — Moderate *(`25% GH`, `5% HH`)* | `30,43%` | `33,03%` | `33,37%` | `37,18%` |
| Base `50 ml` — Heavy *(`45% GH`, `10% HH`)* | `32,82%` | `35,39%` | `35,82%` | `39,16%` |
| *Theo số ly:* `25%` ly cocktail `GH` (`18,2%` DT) + `5%` HH | `29,91%` | `32,39%` | `32,63%` | `36,71%` |
| *Theo số ly:* `45%` ly cocktail `GH` (`35,3%` DT) + `10%` HH | `32,22%` | `34,67%` | `34,98%` | `38,63%` |

### 6.4. Bóc tách biên tác động từng chương trình *(trên kịch bản `B. Balanced Hybrid`, giá lẻ `v2`)*
- Sàn **No Promo:** **`30,02%`**
- Chỉ **Game Hour `2+1`** (`25%` DT cocktail): **`30,82%`** *(`+0,80 pp`)* · (`45%` DT cocktail): **`31,46%`** *(`+1,44 pp`)*
- Chỉ **Happy Hour `450k++` (`2 GLS Torre`)** (`5%` DT): **`31,84%`** *(`+1,82 pp`)* · (`10%` DT): **`33,65%`** *(`+3,63 pp`)*
- Chỉ **Happy Hour `450k++` (`1 BTL Torre`)** (`5%` DT): **`34,32%`** *(`+4,30 pp`)* · (`10%` DT): **`38,62%`** *(`+8,60 pp`)*

*Nhận xét vận hành:* Trên tổng COGS quán, **cấu trúc combo Happy Hour `450k++` gây biến động mạnh gấp 2–3 lần Game Hour `2+1`**. Chỉ `10%` doanh thu rơi vào combo `1 BTL Torre Oria + Pizza` đủ đẩy COGS toàn quán vọt gần `+9 pp` (`30,0% → 38,6%`).

---

## 7. Đầu Vào Đề Xuất Cho Mô Hình Hòa Vốn Hợp Nhất (`08`) & Câu Hỏi Field Check

1. **Bộ COGS % chuyển giao cho `@breakeven-model` (trên `B. Balanced Hybrid`):**
   - **Sàn (No promo):** `30,02%` *(B2B: `25,78%`)*
   - **Khuyến nghị Base Case (`Moderate`, `2 GLS Torre Oria`):** **`32,60%`** *(B2B: `27,72%`)*
   - **Thận trọng (`Heavy`, `2 GLS Torre Oria`):** **`34,95%`** *(B2B: `29,46%`)*
   - **Stress Test (`Heavy`, nếu thực tế là `1 BTL Torre Oria`):** **`39,92%`** *(B2B: `33,68%`)*
2. **Kiểm tra thực địa ưu tiên số 1:** Xác minh điều kiện áp dụng chính xác của **`Happy Hour 450k++`** (`2 ly` hay `1 chai`, dòng vang nào được chọn, có loại trừ `Veuve Guillot` và `Bò Kho` không) và tỷ trọng đơn bán thực tế giữa `17:00–19:00` và `20:00–22:00` trên máy POS MISA CukCuk.
3. **Kiểm tra thực địa ưu tiên số 2:** Xác nhận giá sỉ `B2B` của 7 món `APERO` đông lạnh và có giới hạn `Aperol Spritz` / `STONE FREE` trong chương trình Game Hour `2+1` hay không.
