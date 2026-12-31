# Đối Chiếu Giá Vốn (COGS) Cur8 Với `fnb-supplier-api` & Đề Xuất Tối Ưu Nhà Cung Cấp

**Ngày cập nhật:** 31/12/2026  
**Nguồn dữ liệu Cur8:** [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv) (107 SKU menu `active`), [`06-ingredient-inventory-and-market-prices.md`](./06-ingredient-inventory-and-market-prices.md), [`07-full-menu-recipe-cogs-and-mix.md`](./07-full-menu-recipe-cogs-and-mix.md), [`08d-cogs-50ml-hh-gamehour-update.md`](./08d-cogs-50ml-hh-gamehour-update.md).  
**Nguồn API đối chiếu (chỉ đọc `GET`):** `http://127.0.0.1:8001` (`fnb-supplier-api`, đã quét **10.824 offers có giá** thuộc **15 chi nhánh NCC tại `HCM`**; phụ lục riêng **QKAWine `HAN`** cho rượu mạnh thiếu ở TP.HCM).  
**Bảo mật dữ liệu:** Chỉ thực hiện `GET` (`/v1/categories`, `/v1/suppliers`, `/v1/suppliers/{id}`, `/v1/offers`). Không gửi dữ liệu nội bộ Cur8 sang `fnb-supplier-api`.

> **Mọi đề xuất đều là *ứng viên giảm COGS — cần gọi chốt giá sỉ, MOQ, phí ship & VAT cuối*.**  
> **Lưu ý hệ VAT:** Mốc giá cũ Cur8 (`[T2: Proxy]`) chưa tách cột VAT nên ghi `chưa rõ VAT`. Do đó, các dòng `excluded_vat` luôn hiện **cả giá đã VAT và chưa VAT** (hoặc sensitivity `+8%`/`+10%` nếu API thiếu `vat_rate`).

## 0. Phạm Vi Dữ Liệu & Danh Sách 15 NCC Tại TP.HCM (`HCM`)

- **Thành phố hoạt động (`city_code`):** **`HCM`** — *49 Phó Đức Chính, Phường Bến Thành (cũ: Nguyễn Thái Bình), Quận 1, TP.HCM* ([`00-business-model-and-sources.md`](./00-business-model-and-sources.md)).
- **Sản lượng/tháng:** **`UNKNOWN`** (chỉ có kịch bản tỷ trọng doanh thu `A/B/C/D` `[T3: Assumption]`, chưa có dữ liệu xuất kho/POS thực tế) → xếp hạng theo `%` tiết kiệm/đơn vị và tác động `COGS %` từng món.
- **Danh mục chuẩn API (`/v1/categories`):** `alcohol_spirits`, `beverage_rtd`, `coffee_tea`, `syrup_puree`, `milk_cream`, `butter_cheese`, `fresh_fruit`, `fresh_herb`, `fresh_egg`, `canned_veg_fruit`, `frozen_prepared_food`, `processed_meat`, `frozen_produce`, `cooking_oil`, `sauce_condiment`, `sugar_sweetener`, `salt`, `spice_dry`, `noodle_pasta`, `bread_bakery`.

| NCC (`HCM`) | Vai trò | Số offer có giá | `price_vat_basis` | SĐT chính |
| :--- | :---: | :---: | :--- | :--- |
| Công ty TNHH Tạp Dề Đỏ (Red Apron) — TP. Hồ Chí Minh | `distributor` | 3.388 | `included_vat` | `+842838228260` |
| KAMEREO | `distributor` | 2.442 | `excluded_vat` | `+84812463727` |
| Công ty TNHH Hầm Rượu Việt Nam (WINECELLAR.vn) — TP. Hồ Chí Minh | `distributor` | 1.540 | `included_vat` | `+84916733416` |
| Công ty TNHH MTV CloudMart (TP.HCM) | `distributor` | 746 | `unknown` | `+84869009024` |
| Công ty Cổ phần Vinbar | `wholesaler` | 678 | `included_vat` | `+84907095295` |
| Rượu VN (ruouvn.com) — TP. Hồ Chí Minh | `retailer` | 580 | `unknown` | `+84946680186` |
| CÔNG TY TNHH QUEEN PACK (CN TP.HCM) | `manufacturer` | 448 | `excluded_vat, unknown` | `+84853886622` |
| Công ty TNHH Thương Mại Dịch Vụ ANN (KOTA) | `distributor` | 322 | `excluded_vat` | `+84909420881` |
| CÔNG TY CỔ PHẦN ĐẦU TƯ ORGANICA | `retailer` | 227 | `unknown` | `+84901828689` |
| Công ty TNHH Biogreen (TP.HCM) | `manufacturer` | 172 | `unknown` | `+84937016985` |
| Công ty TNHH Thương mại Dịch vụ An Bình Phát | `distributor` | 109 | `included_vat` | `+84865666706` |
| CÔNG TY TNHH ZIN FOOD SÀI GÒN (HCM) | `wholesaler` | 99 | `unknown` | `+84823005005` |
| CÔNG TY CỔ PHẦN LA BÀN FOOD (CN TP.HCM) | `wholesaler` | 33 | `unknown` | `+84935917037` |
| Công ty TNHH Thương Mại MITC (Tâm Việt Supply) | `distributor` | 25 | `unknown` | `+84902527600` |
| Công ty TNHH Sản Xuất & Thương Mại HUTRAPACK (TP.HCM) | `manufacturer` | 15 | `unknown` | `+84396095890` |

## 1. Top Ưu Tiên Đàm Phán (Gom Đơn Theo NCC Để Đạt MOQ & Freeship)

| Ưu tiên | NCC (`vai trò` · SĐT) | Nhóm món gom được | Mức giảm/đơn vị *(chú ý VAT)* | Lưu ý kiểm chứng |
| :---: | :--- | :--- | :--- | :--- |
| **#1** | **KAMEREO** (`distributor` · `+84812463727`) | **Cùng hãng:** LaVie 500ml, Club Soda, Farm Best fries, Ritz 247g, Sprite, Tonic, Chanh, Cam, Xoài cắt sẵn. **Thay thế:** Prima Apple 100%, Prima Cranberry 16%, Ngô F&G, Meito 7mm, Tài Lộc, Mlekovita UHT, NH Foods, Aquafina Soda, Torani Vanilla | **Cùng hãng (đã VAT):** Ritz **`-23,5%`**, Club Soda **`-13,0%`**, Farm Best **`-13,9%`**, LaVie **`-9,5%`**, Chanh **`-28,6%`**, Cam **`-38,6%`**, Xoài cắt **`-8,8%`**. **Thay thế (đã VAT):** Cranberry **`-55,7%`**, Apple 100% **`-36,8%`**, Ngô **`-36,6%`**, Mlekovita **`-24,6%`**, Meito **`-22,8%`**, Tài Lộc **`-19,8%`**, Aquafina Soda **`-16,6%`**, Xúc xích **`-15,2%`** | Rủi ro thấp với nhóm cùng hãng; nhóm thay thế test vị trước khi chốt |
| **#2** | **WINECELLAR.vn** (`distributor` · `+84916733416`) | **Thay thế House Wine / Sparkling:** *Tavernello* trắng/đỏ, *Cielo*, *Tavernello Spumante*, *Prince De Richemont Brut*, *Tini Prosecco*, *Osborne Vermouth 1L* | **Đã VAT:** Sparkling **`-38,4%` đến `-41,9%`**, House Wine **`-31,8%`**, Prosecco **`-24,2%`**, Vermouth 1L **`-17,5%`** | Đổi nhãn vang nhà → nếm mẫu thử & xin giá hợp đồng On-Trade |
| **#3** | **KOTA (ANN)** (`distributor` · `+84909420881`) | Tài Lộc, Mlekovita 1L, Milklab 1L, DaVinci Caramel 750ml, Torani Vanilla 700ml, Vải Prefer, ICEHOT | **Chưa VAT** *(+8% sens.)*: Tài Lộc `-26,2%` *(`-20,2%`)*, Milklab `-34,5%` *(`-29,2%`)*, Mlekovita `-32,0%` *(`-26,6%`)*, DaVinci `-14,7%` *(`-7,9%`)* | Xác nhận `vat_rate`, phí ship và **date/nguồn gốc Milklab `27k/l`** |
| **#4** | **Vinbar** (`wholesaler` · `+84907095295`) | Cozy Nhài 25 túi, Phúc Long Lài 25 túi, Tài Lộc, Mama Rosa, Rich's Creamer 454g | **Đã VAT:** Cozy **`-32,0%`** (`1.360 đ/túi`), Phúc Long **`-24,0%`** (`1.520 đ/túi`), Tài Lộc **`-16,9%`**, Mama Rosa **`-72,3%`** *(hạ cấp hãng)*, Rich's Creamer `68.282 đ/kg` *(khác đơn vị `kg ≠ l` & gốc thực vật)* | Mama Rosa khác đẳng cấp Monin; lưu ý có chiết khấu thùng in trong tên SKU |
| **#5** | **Red Apron** (`distributor` · `+842838228260`) | 4 chai vang gốc (*De Bortoli*, *Casillero*, *Gunderloch*, *L de Laroche*) + *Dolin*, *Luxardo*, *Georges XV*, *Bottega* | Giá web phần lớn cao hơn mốc cũ (trừ *Georges XV* `-40,8%`, *Bottega* `-13,0%`, cần xác nhận 750ml) | Đòn bẩy chính là xin **báo giá Horeca B2B** từ đúng nhà nhập khẩu |

*Tham khảo ngoài TP.HCM:* Duy nhất **QKAWine (`HAN`, `+84363909636`, `excluded_vat`)** có đủ **14/16 dòng rượu mạnh & liqueur** thiếu tại HCM (chi tiết ở Bảng 3.3 & Phụ lục 5).

## 2. Bảng Chi Tiết Đối Chiếu Theo Từng Nguyên Liệu Cur8 (`city_code = HCM`)

*(Thứ tự 7 cột chuẩn: `Nguyên liệu Cur8` → `Đề xuất` → `Giá cũ` → `Giá mới` → `Chênh` → `NCC` → `Link gốc`. Mã `offer_id`, giá API thô, `fetched_at` và SĐT được lưu đầy đủ ở [Phụ lục 5](#5-phụ-lục-kiểm-toán-offer_id-raw-price-fetched_at--sđt) để bảng này gọn, dễ đọc.)*

| Nguyên liệu Cur8 | Đề xuất | Giá cũ | Giá mới | Chênh | NCC | Link gốc |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| **Torre Oria Sauv Blanc (750 ml)** | **Thay thế:** Tavernello Trebbiano Chardonnay 750ml *(test vị cho HH)* | 496.667 đ/l<br>*(372,5k/chai, chưa rõ VAT)* | **338.800 đ/l** (đã VAT) | **-31,8%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/tavernello-trebbiano-chardonnay-rubicone) |
|  | **Thay thế:** Tini Trebbiano Chardonnay 750ml |  | **338.800 đ/l** (đã VAT) | **-31,8%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/tini-trebbiano-chardonnay-rubicone) |
|  | **Thay thế:** Cielo Chardonnay 750ml |  | **338.800 đ/l** (đã VAT) | **-31,8%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/cielo-chardonnay) |
| **Torre Oria Cab Sauv (750 ml)** | **Thay thế:** Tavernello Sangiovese Merlot 750ml *(test vị cho HH)* | 496.667 đ/l<br>*(372,5k/chai, chưa rõ VAT)* | **338.800 đ/l** (đã VAT) | **-31,8%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/tavernello-sangiovese-merlot) |
|  | **Thay thế:** Cielo Merlot 750ml |  | **338.800 đ/l** (đã VAT) | **-31,8%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/cielo-merlot) |
|  | **Thay thế:** Château Guion Barrail Bordeaux 750ml |  | **440.000 đ/l** (đã VAT) | **-11,4%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-phap/chateau-guion-barrail-bordeaux-2023) |
| **Veuve Guillot Brut (750 ml)** | **Thay thế:** Tavernello Organico Spumante 750ml *(Extra Dry)* | 833.333 đ/l<br>*(625k/chai, chưa rõ VAT)* | **484.000 đ/l** (đã VAT) | **-41,9%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/tavernello-spumante-ditalia-extra-dry) |
|  | **Thay thế:** Prince De Richemont Brut Pháp 750ml *(Blanc de Blancs)* |  | **513.333 đ/l** (đã VAT) | **-38,4%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-phap/prince-de-richemont-brut-blanc-de-blancs) |
|  | **Thay thế:** Georges XV Sparkling Brut *(xác nhận 750ml)* |  | **493.333 đ/l** (tạm 750ml, đã VAT) | **-40,8%** | Red Apron | [Xem](https://redapron.vn/products/georges-xv-sparkling-brut) |
| **Botter Spumante Brut (750 ml)** | **Thay thế:** Vigneti Romio Spumante 750ml *(Extra Dry)* | 766.667 đ/l<br>*(575k/chai, chưa rõ VAT)* | **484.000 đ/l** (đã VAT) | **-36,9%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/vigneti-romio-novebolle-romagna-spumante-extra-dry) |
|  | **Thay thế:** Tini Prosecco 750ml *(hợp Aperol Spritz)* |  | **580.800 đ/l** (đã VAT) | **-24,2%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vang-y/tini-prosecco) |
|  | **Thay thế:** Bottega Millesimato Brut *(xác nhận 750ml)* |  | **666.667 đ/l** (tạm 750ml, đã VAT) | **-13,0%** | Red Apron | [Xem](https://redapron.vn/products/bottega-millesimato-brut-spumante-bianco-0700037) |
| **De Bortoli DB Chardonnay (750 ml)** | **Cùng hãng:** De Bortoli DB Winemaker Chardonnay *(xin giá Horeca)* | 566.667 đ/l<br>*(425k/chai, chưa rõ VAT)* | **880.000 đ/l** (tạm 750ml, đã VAT) | **+55,3%** | Red Apron | [Xem](https://redapron.vn/products/de-bortoli-db-winemaker-selection-chardonnay-riverina-0200586) |
| **Casillero del Diablo Merlot (750 ml)** | **Cùng hãng:** Casillero del Diablo Reserva Merlot *(xin giá Horeca)* | 616.000 đ/l<br>*(462k/chai, chưa rõ VAT)* | **840.000 đ/l** (tạm 750ml, đã VAT) | **+36,4%** | Red Apron | [Xem](https://redapron.vn/products/concha-y-toro-casillero-del-diablo-reserva-merlot-central-valley-0100155) |
| **Gunderloch Fritz's Riesling (750 ml)** | **Cùng hãng:** Gunderloch Fritz Riesling Fruity *(xin giá Horeca)* | 800.000 đ/l<br>*(600k/chai, chưa rõ VAT)* | **1.080.000 đ/l** (tạm 750ml, đã VAT) | **+35,0%** | Red Apron | [Xem](https://redapron.vn/products/gunderloch-fritz-riesling-fruity-rheinhessen-0200167) |
| **L de Laroche Pinot Noir (750 ml)** | **Cùng hãng:** L de Laroche Pinot Noir IGP d'Oc *(xin giá Horeca)* | 813.333 đ/l<br>*(610k/chai, chưa rõ VAT)* | **880.000 đ/l** (tạm 750ml, đã VAT) | **+8,2%** | Red Apron | [Xem](https://redapron.vn/products/l-de-laroche-pinot-noir-igp-doc-0100944) |
| **Glenfiddich 12 YO (700 ml)** | **Cùng hãng:** Glenfiddich 12 Năm *(retailer, xác nhận 700ml)* | 1.571.429 đ/l<br>*(1.100k/chai, chưa rõ VAT)* | 1.505.714 đ/l (tạm 700ml, chưa rõ VAT) | -4,2% | Rượu VN (retail) | [Xem](https://ruouvn.com/ruou-glenfiddich/ruou-glenfiddich-12-nam) |
|  | **Thay thế:** Glen Moray Our Classic 700ml *(Single Malt)* |  | **1.382.857 đ/l** (đã VAT) | **-12,0%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-whisky-single-malt/glen-moray-our-classic) |
| **Mancino Bianco (750 ml)** | **Thay thế:** Osborne Vermouth Nordesía 1L *(lợi quy cách 1L)* | 933.333 đ/l<br>*(700k/chai, chưa rõ VAT)* | **770.000 đ/l** (đã VAT) | **-17,5%** | WINECELLAR.vn | [Xem](https://winecellar.vn/ruou-vermouth/osborne-vermouth-nordesia-vermu) |
|  | **Thay thế:** Dolin Vermouth White 750ml |  | **920.000 đ/l** (đã VAT) | **-1,4%** | Red Apron | [Xem](https://redapron.vn/products/dolin-vermouth-de-chambery-white-75cl-0800042) |
| **Mancino Rosso (750 ml)** | **Thay thế:** Dolin Vermouth Red 750ml *(test Negroni)* | 900.000 đ/l<br>*(675k/chai, chưa rõ VAT)* | **920.000 đ/l** (đã VAT) | **+2,2%** | Red Apron | [Xem](https://redapron.vn/products/dolin-vermouth-de-chambery-red-75cl-0800041) |
| **Aperol (1 L)** | **Thay thế:** Luxardo Spritz Aperitivo 1L *(xin giá Horeca)* | 670.000 đ/l<br>*(670k/chai, chưa rõ VAT)* | **840.000 đ/l** (đã VAT) | **+25,4%** | Red Apron | [Xem](https://redapron.vn/products/luxardo-spritz-aperitivo-1l-0600152) |
| **Disaronno Amaretto (700 ml)** | **Thay thế:** Luxardo Amaretto di Saschira 1L *(khác syrup Monin)* | 985.714 đ/l<br>*(690k/chai, chưa rõ VAT)* | **1.010.000 đ/l** (đã VAT) | **+2,5%** | Red Apron | [Xem](https://redapron.vn/products/luxardo-amaretto-di-saschira-1l-0600149) |
| **Fee Brothers Bitter (150 ml)** | **Thay thế:** Luxardo Bitters Sour Cherry 200ml | 3.666.667 đ/l<br>*(550k/chai, chưa rõ VAT)* | **4.000.000 đ/l** (đã VAT) | **+9,1%** | Red Apron | [Xem](https://redapron.vn/products/luxardo-bitters-sour-cherry-20cl-0600271) |
|  | **Thay thế:** Luxardo Bitters Orange 200ml |  | **4.000.000 đ/l** (đã VAT) | **+9,1%** | Red Apron | [Xem](https://redapron.vn/products/luxardo-bitters-orange-20cl-0600272) |
| **LaVie 500ml (thùng 24)** | **Cùng hãng:** La Vie 500ml × 24 chai | 7.458 đ/l<br>*(89,5k/thùng, chưa rõ VAT)* | **6.750 đ/l** (đã VAT 8%)<br>*6.250 đ chưa VAT* | **-9,5%** (đã VAT)<br>*-16,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-khoang-la-vie-500ml-x-24-chai-S376) |
|  | **Cùng hãng:** LaVie 500ml × 24 chai |  | **7.917 đ/l** (đã VAT) | **+6,1%** | An Bình Phát | [Xem](https://anbinhphat.com/san-pham/nuoc-khoang-lavie-500ml-24-chai-thung) |
| **Schweppes Club Soda (320ml × 24)** | **Cùng hãng:** Schweppes Soda 320ml × 24 lon | 23.438 đ/l<br>*(180k/thùng, chưa rõ VAT)* | **20.391 đ/l** (đã VAT 8%)<br>*18.880 đ chưa VAT* | **-13,0%** (đã VAT)<br>*-19,4% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-soda-co-gas-schweppes-320ml-x-24-lon-D479) |
|  | **Thay thế:** Aquafina Soda 320ml × 24 lon |  | **19.547 đ/l** (đã VAT 8%)<br>*18.099 đ chưa VAT* | **-16,6%** (đã VAT)<br>*-22,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-soda-co-gas-aquafina-320ml-x-24-lon-D561) |
| **Sprite (320ml × 24)** | **Cùng hãng:** Sprite 320ml × 24 lon | 24.740 đ/l<br>*(190k/thùng, chưa rõ VAT)* | **24.188 đ/l** (đã VAT 8%)<br>*22.396 đ chưa VAT* | **-2,2%** (đã VAT)<br>*-9,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-sprite-320ml-x-24-lon-D008) |
| **Schweppes Tonic (320ml × 24)** | **Cùng hãng:** Schweppes Tonic 320ml × 24 lon | 23.112 đ/l<br>*(177,5k/thùng, chưa rõ VAT)* | **22.922 đ/l** (đã VAT 8%)<br>*21.224 đ chưa VAT* | **-0,8%** (đã VAT)<br>*-8,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-schweppes-tonic-320ml-x-24-lon-D005) |
| **Schweppes Ginger Ale (320ml × 24)** | **Cùng hãng:** Schweppes Ginger Ale 320ml × 24 lon | 26.367 đ/l<br>*(202,5k/thùng, chưa rõ VAT)* | **27.844 đ/l** (đã VAT 8%)<br>*25.781 đ chưa VAT* | **+5,6%** (đã VAT)<br>*-2,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-schweppes-dry-ginger-ale-320ml-x-24-lon-D478) |
| **Singha Soda (325ml × 24)** | **Cùng hãng:** Singha Soda 325ml × 24 chai | 27.564 đ/l<br>*(215k/thùng, chưa rõ VAT)* | **28.938 đ/l** (đã VAT 8%)<br>*26.795 đ chưa VAT* | **+5,0%** (đã VAT)<br>*-2,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-soda-co-gas-singha-325ml-x-24-chai-D551) |
| **Saigon Special (330ml × 24)** | **Cùng hãng:** Saigon Special Lon 330ml × 24 | 43.561 đ/l<br>*(345k/thùng, chưa rõ VAT)* | **45.972 đ/l** (đã VAT 10%)<br>*41.793 đ chưa VAT* | **+5,5%** (đã VAT)<br>*-4,1% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-bia-saigon-special-lon-330ml-x-24-lon-S252) |
|  | **Thay thế:** Saigon Lager Lon 330ml × 24 *(khác loại bia)* |  | **36.806 đ/l** (đã VAT 10%)<br>*33.460 đ chưa VAT* | **-15,5%** (đã VAT)<br>*-23,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-bia-saigon-lager-lon-330ml-x-24-lon-S703) |
| **Hạt cà phê blend rang mộc** | **Thay thế:** Trung Nguyên S xay sẵn 500g *(chỉ pha phin!)* | 195.000 đ/kg<br>*(chưa rõ VAT)* | 158.000 đ/kg (chưa VAT)<br>*~170.640 đ nếu +8%* | -19,0% (chưa VAT)<br>*-12,5% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/ca-phe-phin-trung-nguyen-chinh-phuc-s-500g) |
|  | **Thay thế:** Trung Nguyên S xay sẵn 500g *(chỉ pha phin!)* |  | **182.520 đ/kg** (đã VAT 8%)<br>*169.000 đ chưa VAT* | **-6,4%** (đã VAT)<br>*-13,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/ca-phe-chu-s-trung-nguyen-xay-san-500g-S717) |
| **Sữa đặc NSPM (1.284g × 12)** | **Cùng hãng*:** NSPM Xanh Biển 1.284g × 12 *(nhẹ béo hơn)* | 50.623 đ/kg<br>*(780k/thùng, chưa rõ VAT)* | **46.893 đ/kg** (đã VAT 8%)<br>*43.419 đ chưa VAT* | **-7,4%** (đã VAT)<br>*-14,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-sua-dac-ngoi-sao-phuong-nam-xanh-bien-1284g-x-12-hop-S290) |
|  | **Thay thế:** Tài Lộc Vinamilk 1,284kg |  | 37.383 đ/kg (chưa VAT)<br>*~40.374 đ nếu +8%* | -26,2% (chưa VAT)<br>*-20,2% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/tai-loc-sua-dac-1284kg) |
|  | **Thay thế:** Tài Lộc Vinamilk 1.284g × 12 |  | **40.584 đ/kg** (đã VAT 8%)<br>*37.578 đ chưa VAT* | **-19,8%** (đã VAT)<br>*-25,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-sua-dac-tai-loc-vinamilk-1284g-x-12-hop-D544) |
| **Sữa tươi Dalatmilk** | **Cùng hãng:** Dalat Milk thanh trùng 950ml | 41.193 đ/l<br>*(chưa rõ VAT)* | **44.905 đ/l** (đã VAT 8%)<br>*41.579 đ chưa VAT* | **+9,0%** (đã VAT)<br>*+0,9% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/sua-tuoi-thanh-trung-dalat-milk-950ml-D043) |
|  | **Thay thế:** Milklab UHT 1L *(cần kiểm date!)* |  | 27.000 đ/l (chưa VAT)<br>*~29.160 đ nếu +8%* | -34,5% (chưa VAT)<br>*-29,2% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/sua-tuoi-milklab-1l-sua-tiet-trung-nguyen-kem) |
|  | **Thay thế:** Mlekovita UHT 3,5% 1L × 12 *(test foam latte)* |  | **31.050 đ/l** (đã VAT 8%)<br>*28.750 đ chưa VAT* | **-24,6%** (đã VAT)<br>*-30,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-sua-tiet-trung-mlekovita-35-beo-1l-x-12-hop-DAI062) |
| **Sữa Meiji 3,9% (Add-on)** | **Cùng hãng:** Meiji 3,9% 946ml × 12 hộp *(khớp giá chưa VAT)* | 52.590 đ/l<br>*(597k/thùng 12×946ml, chưa rõ VAT)* | **56.797 đ/l** (đã VAT 8%)<br>*52.590 đ chưa VAT* | **+8,0%** (đã VAT)<br>*-0,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-sua-tuoi-thanh-trung-nguyen-chat-39-chat-beo-meiji-946ml-x-12-hop-DAI095) |
| **Kem sữa Rich's 35%** | **Thay thế:** ICEHOT kem thực vật 454g × 24 *(kg ≠ l, non-dairy)* | 130.000 đ/l<br>*(chưa rõ VAT)* | **71.861 đ/kg** (đã VAT 8%)<br>*66.538 đ chưa VAT* | — | KAMEREO | [Xem](https://kamereo.vn/products/thung-kem-beo-thuc-vat-icehot-454g-x-24-hop-S582) |
|  | **Thay thế:** Rich's ICEHOT thực vật 454g *(kg ≠ l, non-dairy)* |  | 70.485 đ/kg (chưa VAT)<br>*~76.123 đ nếu +8%* | — | KOTA (ANN) | [Xem](https://kotavn.com/product/kem-beo-thuc-vat-richs-icehot-454g-mau-moi) |
|  | **Thay thế:** Millac Gold 1L (dairy blend) *(hỏi % béo & VAT)* |  | 115.000 đ/l (chưa rõ VAT) | -11,5% | CloudMart | [Xem](https://cloudmart.vn/san-pham/kem-sua-whipping-millac-gold-1l) |
| **Monin Syrup (700 ml)** | **Thay thế:** Torani Vanilla Pháp 750ml | 289.286 đ/l<br>*(202,5k/chai, chưa rõ VAT)* | **261.067 đ/l** (đã VAT 10%)<br>*237.333 đ chưa VAT* | **-9,8%** (đã VAT)<br>*-18,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/siro-vani-phap-torani-classic-750ml-S359) |
|  | **Thay thế:** DaVinci Caramel 750ml |  | 246.667 đ/l (chưa VAT)<br>*~266.400 đ nếu +8%* | -14,7% (chưa VAT)<br>*-7,9% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/syrup-davinci-caramel-750ml) |
|  | **Thay thế:** Mama Rosa Chocolate 700ml *(hạ cấp hãng!)* |  | **80.000 đ/l** (đã VAT) | **-72,3%** | Vinbar | [Xem](https://vinbar.vn/products/siro-golden-farm-chocolate?variant=1036373897) |
| **Bột Cacao** | **Thay thế:** Boduo 1kg | 140.000 đ/kg<br>*(chưa rõ VAT)* | 140.000 đ/kg (chưa rõ VAT) | 0,0% | CloudMart | [Xem](https://cloudmart.vn/san-pham/bot-cacao-boduo-1kg-goi) |
|  | **Thay thế:** Lộc Phát 1kg |  | **186.000 đ/kg** (đã VAT) | **+32,9%** | Vinbar | [Xem](https://vinbar.vn/products/bot-cacao-loc-phat-1kg-12-goi-thung?variant=1128845581) |
| **Nước cốt dừa Chaokoh (1 L)** | **Thay thế:** Xim Mom Cooks 400ml × 24 *(mốc 07 ước thấp?)* | 50.417 đ/l<br>*(605k/12, chưa rõ VAT)* | **75.600 đ/l** (đã VAT 8%)<br>*70.000 đ chưa VAT* | **+50,0%** (đã VAT)<br>*+38,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-cot-dua-xim-mom-cooks-400ml-x-24-lon-S675) |
|  | **Cùng hãng:** Chaokoh 1L *(mốc 07 ước thấp!)* |  | 75.000 đ/l (chưa VAT)<br>*~81.000 đ nếu +8%* | +48,8% (chưa VAT)<br>*+60,7% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/nuoc-cot-dua-thai-chaokoh-1l) |
| **Trà túi lọc (Earl Grey / Jasmine)** | **Thay thế:** Cozy Nhài (hộp 25 túi) | 2.000 đ/túi<br>*(chưa rõ VAT)* | **1.360 đ/túi** (đã VAT) | **-32,0%** | Vinbar | [Xem](https://vinbar.vn/products/tra-cozy-nhai?variant=1036214967) |
|  | **Thay thế:** Phúc Long Lài (hộp 25 túi) |  | **1.520 đ/túi** (đã VAT) | **-24,0%** | Vinbar | [Xem](https://vinbar.vn/products/tra-hoa-lai-tui-loc-phuc-long?variant=1036270270) |
|  | **Cùng phân khúc:** Dilmah Bá Tước (hộp 100 túi) *(mốc 07 ước thấp)* |  | **3.445 đ/túi** (đã VAT)<br>*3.190 đ chưa VAT* | **+72,3%** (đã VAT)<br>*+59,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/tra-dilmah-ba-tuoc-2g-x-100-goi-S806) |
| **Đường cát / đường mía** | **Tham chiếu:** Đường Sạch Cô Ba 12kg | — *(chưa tách giá ở 07)* | **27.450 đ/kg** (đã VAT 8%)<br>*25.417 đ chưa VAT* | — | KAMEREO | [Xem](https://kamereo.vn/products/duong-sach-co-ba-bao-12kg-S751) |
|  | **Tham chiếu:** Đường Tinh Luyện Long An 1kg |  | 27.000 đ/kg (chưa VAT)<br>*~29.160 đ nếu +8%* | — | KOTA (ANN) | [Xem](https://kotavn.com/product/duong-tinh-luyen-long-an-1kg) |
| **Hoa Hibiscus khô** | **Khác dạng!:** Hibiscus ngâm đường 950g *(hoa khô: 667k/kg)* | 135.000 đ/kg<br>*(chưa rõ VAT)* | 94.737 đ/kg (chưa rõ VAT) | -29,8% | CloudMart | [Xem](https://cloudmart.vn/san-pham/hoa-atiso-do-hibicus-ngam-duong-wonderful-950g-lon) |
| **Ocean Spray Cranberry (1 L)** | **Thay thế:** Prima Cranberry 16% (1L × 12) *(16% vs ~27%)* | 102.500 đ/l<br>*(chưa rõ VAT)* | **45.375 đ/l** (đã VAT 10%)<br>*41.250 đ chưa VAT* | **-55,7%** (đã VAT)<br>*-59,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-ep-nam-viet-quat-prima-16-1l-x-12-hop-D575) |
| **Ceres Apple / Rambutan (1 L)** | **Thay thế:** Prima Apple 100% (1L × 12) *(thay cả táo tươi!)* | 67.500 đ/l<br>*(chưa rõ VAT)* | **42.660 đ/l** (đã VAT 8%)<br>*39.500 đ chưa VAT* | **-36,8%** (đã VAT)<br>*-41,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-ep-tao-prima-100-1l-x-12-hop-GRO074) |
|  | **Thay thế:** Hortex Apple 100% (1L × 12) |  | **61.110 đ/l** (đã VAT 8%)<br>*56.583 đ chưa VAT* | **-9,5%** (đã VAT)<br>*-16,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-ep-tao-100-nguyen-chat-hortex-1l-x-12-hop-S958) |
| **Chanh không hạt (Lime)** | **Cùng loại:** Chanh không hạt cỡ vừa | 25.000 đ/kg<br>*(chưa rõ VAT)* | **17.850 đ/kg** (đã VAT 5%)<br>*17.000 đ chưa VAT* | **-28,6%** (đã VAT)<br>*-32,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/chanh-khong-hat-lime-mien-tay-co-vua-K161) |
|  | **Cùng loại:** Chanh không hạt Loại 1 *(đẹp garnish)* |  | **22.050 đ/kg** (đã VAT 5%)<br>*21.000 đ chưa VAT* | **-11,8%** (đã VAT)<br>*-16,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/chanh-khong-hat-lime-mien-tay-loai-1-A074) |
| **Cam tươi (vắt nước)** | **Cùng loại:** Cam sành vắt nước | 32.500 đ/kg<br>*(chưa rõ VAT)* | **19.950 đ/kg** (đã VAT 5%)<br>*19.000 đ chưa VAT* | **-38,6%** (đã VAT)<br>*-41,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/cam-sanh-vat-nuoc-mien-tay-K853) |
|  | **Cùng loại:** Cam sành cỡ vừa |  | **25.200 đ/kg** (đã VAT 5%)<br>*24.000 đ chưa VAT* | **-22,5%** (đã VAT)<br>*-26,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/cam-sanh-mien-tay-co-vua-F039) |
| **Táo tươi (ép)** | **Cùng loại:** Táo Xanh Phan Rang *(chua hơn táo đỏ)* | 47.500 đ/kg<br>*(chưa rõ VAT)* | **38.850 đ/kg** (đã VAT 5%)<br>*37.000 đ chưa VAT* | **-18,2%** (đã VAT)<br>*-22,1% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/tao-xanh-phan-rang-K201) |
|  | **Cùng loại:** Táo Đá |  | **47.250 đ/kg** (đã VAT 5%)<br>*45.000 đ chưa VAT* | **-0,5%** (đã VAT)<br>*-5,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/tao-da-F041) |
| **Dứa / thơm tươi** | **Cùng loại:** Thơm loại thường *(theo mùa)* | 14.500 đ/kg<br>*(chưa rõ VAT)* | **15.750 đ/kg** (đã VAT 5%)<br>*15.000 đ chưa VAT* | **+8,6%** (đã VAT)<br>*+3,4% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thom-nguyen-trai-loai-thuong-K160) |
| **Xoài (Soft Signal)** | **Cùng dạng:** Xoài cắt sẵn Kamereo 200g *(không hao gọt)* | 95.000 đ/kg<br>*(xoài cắt, chưa rõ VAT)* | **86.625 đ/kg** (đã VAT 5%)<br>*82.500 đ chưa VAT* | **-8,8%** (đã VAT)<br>*-13,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/xoai-cat-san-kamereo-200g-KC003) |
|  | **Thay thế:** Xoài Cát Chu nguyên trái *(~88,8k/kg thịt)* |  | **57.750 đ/kg** (đã VAT 5%)<br>*55.000 đ chưa VAT* | **-39,2%** (đã VAT)<br>*-42,1% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/xoai-cat-chu-mien-tay-K152) |
| **Vải thiều lon (565 g)** | **Thay thế:** Prefer 565g | 76.991 đ/kg<br>*(43,5k/lon, chưa rõ VAT)* | 70.796 đ/kg (chưa VAT)<br>*~76.460 đ nếu +8%* | -8,0% (chưa VAT)<br>*-0,7% (+8%)* | KOTA (ANN) | [Xem](https://kotavn.com/product/vai-thieu-ngam-nuoc-duong-prefer-565gr-lo-moi) |
|  | **Thay thế:** FoodClub 565g × 12 lon |  | **81.239 đ/kg** (đã VAT 8%)<br>*75.221 đ chưa VAT* | **+5,5%** (đã VAT)<br>*-2,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-vai-thieu-ngam-duong-foodclub-565g-x-12-lon-NON041) |
| **Lòng trắng trứng** | **Khác dạng!:** Trứng nguyên quả QL 60g × 150 *(vỏ + lòng đỏ!)* | 57.500 đ/kg<br>*(chưa rõ VAT)* | **49.000 đ/kg** (đã VAT 5%)<br>*46.667 đ chưa VAT* | **-14,8%** (đã VAT)<br>*-18,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/trung-ga-ql-60g-thung-150-qua-EGG038) |
| **Khoai tây chiên đông lạnh** | **Thay thế:** Meito 7mm (2,5kg × 4) | 74.000 đ/kg<br>*(TB Farm Best & McCain)* | **57.132 đ/kg** (đã VAT 8%)<br>*52.900 đ chưa VAT* | **-22,8%** (đã VAT)<br>*-28,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-khoai-tay-cat-thang-dong-lanh-meito-7mm-25kg-x-4-goi-GRO341) |
|  | **Cùng hãng:** Farm Best (1kg × 10) |  | **63.720 đ/kg** (đã VAT 8%)<br>*59.000 đ chưa VAT* | **-13,9%** (đã VAT)<br>*-20,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-khoai-tay-cat-thang-dong-lanh-farm-best-1kg-x-10-goi-GRO401) |
|  | **Thay thế:** Hychoice răng cưa AA *(cần kiểm VAT)* |  | 41.040 đ/kg (chưa rõ VAT) | -44,5% | La Bàn Food | [Xem](https://labanfood.com/san-pham/khoai-tay-rang-cua) |
| **Pop Chicken C.P.** | **Cùng hãng:** Gà Popcorn CP 1kg *(mốc 07 ước thấp!)* | 80.000 đ/kg<br>*(mốc 07, chưa rõ VAT)* | **133.920 đ/kg** (đã VAT 8%)<br>*124.000 đ chưa VAT* | **+67,4%** (đã VAT)<br>*+55,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/ga-chien-popcorn-dong-lanh-cp-1kg-MEA087) |
| **Xúc xích cocktail xông khói** | **Thay thế:** NH Foods Standard xông khói 500g | 135.000 đ/kg<br>*(67,5k/500g, chưa rõ VAT)* | **114.480 đ/kg** (đã VAT 8%)<br>*106.000 đ chưa VAT* | **-15,2%** (đã VAT)<br>*-21,5% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/xuc-xich-standard-xong-khoi-dong-lanh-nh-foods-500g-M250) |
|  | **Thay thế:** Le Gourmet gà 500g |  | **140.400 đ/kg** (đã VAT 8%)<br>*130.000 đ chưa VAT* | **+4,0%** (đã VAT)<br>*-3,7% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/xuc-xich-ga-dong-lanh-le-gourmet-500g-MEA037) |
|  | **Cùng loại:** Le Gourmet cocktail 500g |  | **171.720 đ/kg** (đã VAT 8%)<br>*159.000 đ chưa VAT* | **+27,2%** (đã VAT)<br>*+17,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/xuc-xich-cocktail-dong-lanh-le-gourmet-goi-500g-M183) |
| **Gyoza Ajinomoto (760 g)** | **Cùng hãng:** Ajinomoto Gyoza 760g × 10 *(khớp chưa VAT)* | 262.500 đ/kg<br>*(199,5k/gói, chưa rõ VAT)* | **283.500 đ/kg** (đã VAT 8%)<br>*262.500 đ chưa VAT* | **+8,0%** (đã VAT)<br>*0,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-banh-xep-nhat-gyoza-ajinomoto-heo-va-ga-760g-x-10-goi-GRO595) |
| **Edamame nguyên trái** | **Cùng SKU:** Edamame nguyên trái 1kg *(khớp chưa VAT)* | 95.000 đ/kg<br>*(chưa rõ VAT)* | **99.750 đ/kg** (đã VAT 5%)<br>*95.000 đ chưa VAT* | **+5,0%** (đã VAT)<br>*0,0% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/dau-nanh-nhat-loai-trai-dong-lanh-edamame-1kg-A389) |
| **Ngô ngọt đóng lon (400 g)** | **Thay thế:** F&G 15 oz 450g | 62.500 đ/kg<br>*(25k/lon, chưa rõ VAT)* | **39.600 đ/kg** (đã VAT 8%)<br>*36.667 đ chưa VAT* | **-36,6%** (đã VAT)<br>*-41,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/ngo-ngot-nguyen-hat-dong-lon-fg-15-oz-450g-S856) |
|  | **Thay thế:** Doveco 380g × 24 lon |  | **41.329 đ/kg** (đã VAT 8%)<br>*38.268 đ chưa VAT* | **-33,9%** (đã VAT)<br>*-38,8% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-ngo-ngot-nguyen-hat-dong-hop-doveco-380g-x-24-hop-GRO323) |
| **Sốt phô mai (Nachos)** | **Thay thế:** Caesar Ajinomoto 1,04kg × 8 *(mốc 07 ước thấp)* | 100.000 đ/kg<br>*(chưa rõ VAT)* | **132.404 đ/kg** (đã VAT 8%)<br>*122.596 đ chưa VAT* | **+32,4%** (đã VAT)<br>*+22,6% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-xot-pho-mai-caesar-ajinomoto-104kg-x-8-chai-GRO321) |
|  | **Thay thế:** Kewpie phô mai 1L × 9 *(l ≠ kg)* |  | **187.080 đ/l** (đã VAT 8%)<br>*173.222 đ chưa VAT* | — | KAMEREO | [Xem](https://kamereo.vn/products/thung-nuoc-xot-pho-mai-kewpie-1l-x-9-chai-S825) |
| **Phô mai Mozzarella** | **Tham chiếu:** DMK tảng 2,5kg *(giá/kg (412,5k/tảng))* | — *(chưa tách giá ở 07)* | 165.000 đ/kg (chưa rõ VAT) | — | La Bàn Food | [Xem](https://labanfood.com/san-pham/pho-mai-tang-mozzarella-dmk) |
|  | **Tham chiếu:** Bottega Zelachi bào 1kg |  | **235.440 đ/kg** (đã VAT 8%)<br>*218.000 đ chưa VAT* | — | KAMEREO | [Xem](https://kamereo.vn/products/pho-mai-mozzarella-bao-bottega-zelachi-1kg-S592) |
| **Phô mai Camembert (125 g)** | **Cùng hãng:** Président Camembert 125g | 760.000 đ/kg<br>*(95k/bánh, chưa rõ VAT)* | **768.960 đ/kg** (đã VAT 8%)<br>*712.000 đ chưa VAT* | **+1,2%** (đã VAT)<br>*-6,3% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/pho-mai-petit-camembert-50-chat-beo-president-125g-DAI117) |
| **Bánh quy Ritz (118 g)** | **Cùng hãng:** Ritz 247g × 10 hộp *(lợi quy cách 247g)* | 245.763 đ/kg<br>*(29k/hộp, chưa rõ VAT)* | **188.016 đ/kg** (đã VAT 8%)<br>*174.089 đ chưa VAT* | **-23,5%** (đã VAT)<br>*-29,2% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-banh-quy-man-ritz-247g-x-10-hop-GRO349) |
|  | **Thay thế:** AFC lúa mì 172g × 16 hộp *(khác kết cấu)* |  | **144.811 đ/kg** (đã VAT 8%)<br>*134.084 đ chưa VAT* | **-41,1%** (đã VAT)<br>*-45,4% chưa VAT* | KAMEREO | [Xem](https://kamereo.vn/products/thung-banh-quy-lua-mi-afc-172g-x-16-hop-GRO325) |

*`Cùng hãng*`: NSPM nhãn xanh biển khác dòng nhãn xanh lá/vàng; `Dấu —` ở cột `Chênh`: khác đơn vị chuẩn (`kg` vs `l`) hoặc mốc `07` chưa tách giá đơn lẻ.*

## 3. So Sánh COGS Theo Menu Khi Thay Đổi Sản Phẩm / NCC

*(Tính trực tiếp từ công thức và giá vốn trong [`data/cur8-recipe-cogs-v2.csv`](./data/cur8-recipe-cogs-v2.csv), dùng **giá đã gồm VAT** của `KAMEREO`, `WINECELLAR.vn`, `Vinbar` để tránh phóng đại mức giảm. `pp` = điểm phần trăm `COGS %` trên giá bán niêm yết chưa VAT/SC của Cur8.)*

### 3.1. Tác động từng món trên menu tại **TP.HCM (`HCM`)**

| Danh mục | Món | Giá bán | COGS cũ | Đổi nguyên liệu *(Loại · NCC)* | COGS mới | Giảm COGS |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| Wine & Bubbles (GLS) | **Veuve Guillot Brut (GLS)** | 170k | 125,00k (73,5%) | Veuve → Tavernello Spumante *(Thay thế · WINECELLAR)* | **72,60k (42,7%)** | **-52,40k (-30,8 pp)** |
| Wine & Bubbles (BTL) | **Veuve Guillot Brut (BTL)** | 1.010k | 625,00k (61,9%) | Veuve → Tavernello Spumante *(Thay thế · WINECELLAR)* | **363,00k (35,9%)** | **-262,00k (-25,9 pp)** |
| Wine & Bubbles (GLS) | **Veuve Guillot Brut (GLS)** | 170k | 125,00k (73,5%) | Veuve → Prince De Richemont Brut Pháp *(Thay thế · WINECELLAR)* | **77,00k (45,3%)** | **-48,00k (-28,2 pp)** |
| Juice | **Apple Juice (fresh)** | 65k | 31,02k (47,7%) | Táo tươi 650g → Prima Apple 100% 210ml *(Thay thế · KAMEREO)* | **9,10k (14,0%)** | **-21,92k (-33,7 pp)** |
| Juice | **Cranberry Juice (boxed)** | 65k | 22,70k (34,9%) | Ocean Spray → Prima Cranberry 16% *(Thay thế · KAMEREO)* | **10,13k (15,6%)** | **-12,57k (-19,3 pp)** |
| Wine & Bubbles (GLS) | **Torre Oria Sauv Blanc (GLS)** | 170k | 74,50k (43,8%) | Torre Oria → Tavernello Trắng *(Thay thế · WINECELLAR)* | **50,82k (29,9%)** | **-23,68k (-13,9 pp)** |
| Wine & Bubbles (GLS) | **Torre Oria Cab Sauv (GLS)** | 170k | 74,50k (43,8%) | Torre Oria → Tavernello Đỏ *(Thay thế · WINECELLAR)* | **50,82k (29,9%)** | **-23,68k (-13,9 pp)** |
| Wine & Bubbles (BTL) | **Torre Oria Sauv Blanc (BTL)** | 1.010k | 372,50k (36,9%) | Torre Oria → Tavernello Trắng *(Thay thế · WINECELLAR)* | **254,10k (25,2%)** | **-118,40k (-11,7 pp)** |
| Wine & Bubbles (BTL) | **Torre Oria Cab Sauv (BTL)** | 1.010k | 372,50k (36,9%) | Torre Oria → Tavernello Đỏ *(Thay thế · WINECELLAR)* | **254,10k (25,2%)** | **-118,40k (-11,7 pp)** |
| Wine & Bubbles (BTL) | **Botter Spumante Brut (BTL)** | 1.140k | 575,00k (50,4%) | Botter → Tini Prosecco *(Thay thế · WINECELLAR)* | **435,60k (38,2%)** | **-139,40k (-12,2 pp)** |
| Juice | **Orange Juice (fresh)** | 65k | 16,61k (25,6%) | Cam sành vắt nước *(Cùng loại · KAMEREO)* | **10,33k (15,9%)** | **-6,28k (-9,7 pp)** |
| Classic Cocktail | **Aperol Spritz** | 250k | 110,94k (44,4%) | Botter → Tini Prosecco + Soda *(Thay thế + Cùng hãng · WINECELLAR + KAMEREO)* | **94,12k (37,6%)** | **-16,82k (-6,7 pp)** |
| Bar Bites & Fresh | **Potato Fries** | 95k | 24,00k (25,3%) | TB 74k → Meito 7mm thùng 10kg *(Thay thế · KAMEREO)* | **19,78k (20,8%)** | **-4,22k (-4,4 pp)** |
| Bar Bites & Fresh | **Potato Fries** | 95k | 24,00k (25,3%) | TB 74k → Farm Best thùng 10kg *(Cùng hãng · KAMEREO)* | **21,43k (22,6%)** | **-2,57k (-2,7 pp)** |
| Bar Bites & Fresh | **Sausage Bites** | 95k | 29,10k (30,6%) | XX cocktail → NH Foods Standard *(Thay thế · KAMEREO)* | **25,41k (26,7%)** | **-3,69k (-3,9 pp)** |
| Coffee & Tea | **Latte** | 75k | 12,77k (17,0%) | Dalatmilk → Mlekovita UHT 3,5% *(Thay thế · KAMEREO)* | **10,54k (14,1%)** | **-2,23k (-3,0 pp)** |
| Coffee & Tea | **Chocolate** | 75k | 10,98k (14,6%) | Dalatmilk → Mlekovita UHT 3,5% *(Thay thế · KAMEREO)* | **9,05k (12,1%)** | **-1,93k (-2,6 pp)** |
| Add-on | **+ Flavour Syrup** | 25k | 5,79k (23,2%) | Monin → Torani Vanilla 750ml *(Thay thế · KAMEREO)* | **5,23k (20,9%)** | **-0,56k (-2,3 pp)** |
| Coffee & Tea | **Mocha** | 85k | 14,00k (16,5%) | Dalatmilk → Mlekovita UHT 3,5% *(Thay thế · KAMEREO)* | **12,33k (14,5%)** | **-1,67k (-2,0 pp)** |
| Bar Bites & Fresh | **Nachos with corn dip** | 185k | 48,50k (26,2%) | Ngô lon 62,5k → F&G 450g *(Thay thế · KAMEREO)* | **45,75k (24,7%)** | **-2,75k (-1,5 pp)** |
| Bar Bites & Fresh | **Baked Camembert & Cracker** | 250k | 111,71k (44,7%) | Ritz 118g → Ritz thùng 10×247g *(Cùng hãng · KAMEREO)* | **108,25k (43,3%)** | **-3,46k (-1,4 pp)** |
| Coffee & Tea | **Bạc Xỉu** | 70k | 7,36k (10,5%) | NSPM → Tài Lộc + Mlekovita *(Thay thế · KAMEREO)* | **6,45k (9,2%)** | **-0,91k (-1,3 pp)** |
| Signature Cocktail | **STONE FREE** | 250k | 98,50k (39,4%) | Mancino → Osborne 1L + Soda + Chanh *(Thay thế + Cùng hãng · WINECELLAR + KAMEREO)* | **95,54k (38,2%)** | **-2,96k (-1,2 pp)** |
| Juice | **Lemonade (fresh)** | 65k | 3,15k (4,8%) | Chanh thường → Chanh cỡ vừa *(Cùng loại · KAMEREO)* | **2,44k (3,7%)** | **-0,71k (-1,1 pp)** |
| RTD & Beer | **Still Water (Lavie 500ml)** | 40k | 3,73k (9,3%) | LaVie 500ml thùng 24 *(Cùng hãng · KAMEREO)* | **3,38k (8,4%)** | **-0,35k (-0,9 pp)** |
| Coffee & Tea | **Earl Grey / Jasmine (HOT)** | 85k | 2,00k (2,4%) | Dilmah → Cozy Nhài 25 túi *(Thay thế · Vinbar)* | **1,36k (1,6%)** | **-0,64k (-0,8 pp)** |
| Mocktail | **Soft Signal** | 180k | 12,75k (7,1%) | Xoài cắt + Torani + Soda + Chanh *(Thay thế + Cùng hãng · KAMEREO)* | **11,50k (6,4%)** | **-1,25k (-0,7 pp)** |
| Coffee & Tea | **Cà Phê Sữa** | 65k | 5,97k (9,2%) | NSPM → Tài Lộc thùng 12 *(Thay thế · KAMEREO)* | **5,62k (8,6%)** | **-0,35k (-0,5 pp)** |
| **Combo HH `17h–19h`** | **2 ly Torre Oria + Margherita** | 450k | 279,68k (62,2%) | Torre Oria → Tavernello *(Thay thế · WINECELLAR)* | **232,32k (51,6%)** | **-47,36k (-10,5 pp)** |
| **Combo HH `17h–19h`** | **2 ly Veuve Guillot + Margherita** | 450k | 380,68k (84,6%) | Veuve → Tavernello Spumante *(Thay thế · WINECELLAR)* | **275,88k (61,3%)** | **-104,80k (-23,3 pp)** |

### 3.2. Tác động ước tính lên **Blended COGS % toàn menu** *(Kịch bản `B. Balanced Hybrid`, `[T3: Assumption]`)*

*(Giả định áp dụng toàn bộ phương án tối ưu rẻ nhất không phá vỡ định vị ở 3.1/3.3; **chưa** tính chiết khấu Horeca cho rượu mạnh chưa có trong API, **chưa** tính B2B `-30%` đồ Apero, **chưa** cộng điều chỉnh `Pop Chicken`/`Chaokoh`/`Dilmah` bị ước thấp ở mục 4.3.)*

| Kịch bản khuyến mãi | COGS nền `v2.0` (`08d`) | Sau khi đổi NCC **`HCM`** | Nếu thêm **`QKAWine (HAN)`** *(+10% VAT, chưa ship)* | Mức giảm tổng |
| :--- | :---: | :---: | :---: | :---: |
| **No Promo** *(0% GH, 0% HH)* | `30,02%` | **`28,22%`** (`-1,80 pp`) | `27,86%` (`-2,16 pp`) | **`-1,80` → `-2,16 pp`** |
| **Moderate Promo** *(25% GH 2+1, 5% HH 2 GLS)* | `32,60%` | **`30,34%`** (`-2,26 pp`) | `29,99%` (`-2,61 pp`) | **`-2,26` → `-2,61 pp`** |

> **Đọc nhanh:** Chỉ riêng việc đổi nhà cung cấp/nhãn hàng ở **`HCM`** (chủ yếu là *house wine/sparkling* tại `WINECELLAR.vn`, nước ép `Prima`, khoai/xúc xích/ngô/Ritz/sữa/mixer tại `KAMEREO`) đã kéo COGS toàn menu giảm **`1,80 pp`** *(No Promo)* đến **`2,26 pp`** *(Moderate Promo — nhờ combo HH 450k++ giảm **`10,52 pp`** từ `66,35%` xuống `55,83%`!)*; nếu cộng thêm rượu mạnh `QKAWine (HAN)` thì giảm **`2,16–2,61 pp`** *(chưa tính phí ship Bắc → Nam)*. Đáng chú ý nhất là **`Aperol Spritz` trong Game Hour `2+1`** giảm từ **`66,6%`** xuống **`56,5%`** (HCM) và **`54,1%`** (HCM + HAN).

### 3.3. Tham khảo bổ sung: COGS từng món nếu nhập rượu mạnh từ **`QKAWine (HAN)`** *(+10% VAT, chưa gồm phí ship Bắc → Nam)*

| Danh mục | Món | Giá bán | COGS cũ | Đổi nguyên liệu *(Loại · NCC)* | COGS mới | Giảm COGS |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| Classic Cocktail | **Aperol Spritz** | 250k | 110,94k (44,4%) | Aperol 1L (HAN) + Tini Prosecco + Soda *(Cùng hãng + Thay thế · QKAWine + WC + KAM)* | **90,22k (36,1%)** | **-20,72k (-8,3 pp)** |
| Straight Pour | **Patrón Reposado** | 365k | 130,20k (35,7%) | Patrón Reposado 750ml *(Cùng hãng · QKAWine (+10%))* | **106,53k (29,2%)** | **-23,67k (-6,5 pp)** |
| Bottle Service | **Patrón Reposado (BTL)** | 5.940k | 1985,54k (33,4%) | Patrón Reposado 750ml *(Cùng hãng · QKAWine (+10%))* | **1630,54k (27,5%)** | **-355,00k (-6,0 pp)** |
| Bottle Service | **Hendrick's (BTL)** | 3.700k | 1060,54k (28,7%) | Hendrick's 1L *(cần xác minh giá!)* *(Cùng hãng · QKAWine (+10%))* | **844,04k (22,8%)** | **-216,50k (-5,9 pp)** |
| Straight Pour | **Hendrick's** | 270k | 73,41k (27,2%) | Hendrick's 1L *(cần xác minh giá!)* *(Cùng hãng · QKAWine (+10%))* | **57,95k (21,5%)** | **-15,46k (-5,7 pp)** |
| Straight Pour | **Monkey 47** | 300k | 175,20k (58,4%) | Monkey 47 500ml *(Cùng hãng · QKAWine (+10%))* | **159,70k (53,2%)** | **-15,50k (-5,2 pp)** |
| Bottle Service | **Monkey 47 (BTL)** | 5.350k | 1785,54k (33,4%) | Monkey 47 500ml *(Cùng hãng · QKAWine (+10%))* | **1630,54k (30,5%)** | **-155,00k (-2,9 pp)** |
| Bottle Service | **Stoli Premium (BTL)** | 1.750k | 375,54k (21,5%) | Stoli 700ml *(Cùng hãng · QKAWine (+10%))* | **327,04k (18,7%)** | **-48,50k (-2,8 pp)** |
| Classic Cocktail | **Espresso Martini** | 220k | 48,94k (22,2%) | Stoli 700ml + Kahlúa 750ml *(Cùng hãng · QKAWine (+10%))* | **43,38k (19,7%)** | **-5,56k (-2,5 pp)** |
| Straight Pour | **Stoli Premium** | 170k | 24,49k (14,4%) | Stoli 700ml *(Cùng hãng · QKAWine (+10%))* | **21,03k (12,4%)** | **-3,46k (-2,0 pp)** |
| Signature Cocktail | **JAZZ AFTER DARK** | 230k | 60,94k (26,5%) | Disaronno → Giffard Amaretto *(Thay thế · QKAWine (+10%))* | **56,29k (24,5%)** | **-4,65k (-2,0 pp)** |
| Signature Cocktail | **STONE FREE** | 250k | 98,50k (39,4%) | Giffard Peach + Osborne + Soda + Chanh *(Thay thế + Cùng hãng · QKAWine + WC + KAM)* | **93,93k (37,6%)** | **-4,57k (-1,8 pp)** |

## 4. Nguyên Liệu Chưa So Được, Giá Cur8 Đã Tốt & Cảnh Báo Kiểm Toán `06`/`07`/`08d`

### 4.1. Chưa tìm thấy trong 15 NCC TP.HCM
- **`Monkey Shoulder`**, **`Naked Malt`**, **`Another Hendrick's`**, **`Torre Oria`**, **`Veuve Guillot`**, **`Botter Spumante`**, **`Villa Conchi`**, **`Les Jamelles Limoux`**, **`Junbucha` (`Necta`)**, **7 món `APERO` đông lạnh**, **Bakery B2B**, **Tortilla/Nachos chips**, **Lapsang Souchong**, **đá viên Q.1**, và các **shrub/cordial tự làm**.
- **14/16 dòng rượu mạnh & 5/5 liqueur/aperitif** (*Stoli, Reyka, Lunazul, Patrón, Greenall's, Hendrick's, Monkey 47, Grant's, Evan Williams, Balvenie 12, Flor de Caña 4/7, Sailor Jerry, Campari, Aperol, Mancino, Cachaça 51, Cointreau, Kahlúa, Disaronno, Angostura*): chỉ có ở `QKAWine (HAN)` — xem Phụ lục 5.2.

### 4.2. Cur8 đang có mốc giá rẻ hơn / ngang giá web công khai (giữ NCC hiện tại)
- **`Coca-Cola` 320ml** (`190k` vs `KAMEREO` `194k` chưa VAT / `213,4k` đã VAT), **`Red Bull` 250ml** (`210k` vs `245k` / `269,5k`), **`Singha Soda`** (`215k` vs `209k` / `225,7k`), **`Saigon Special Lon`** (`345k` vs `331k` / `364,1k`), **`Gyoza`**, **`Edamame`**, **`Meiji 3,9%`**, **`Dứa`**, **`Táo đá`**, và **4 chai vang `Red Apron`** (giá web cao hơn mốc cũ `+8%` đến `+55%` → chỉ xin giá Horeca).

### 4.3. Cảnh báo kiểm toán mốc `06`/`07`/`08d` & 4 bẫy đã chặn
1. **Mốc `07` khớp giá *chưa VAT* Kamereo:** `Gyoza` (`199,5k`), `Edamame` (`95k`), `Meiji 3,9%` (`597k`) — giá thực trả đã VAT cao hơn `+5%` đến `+8%`.
2. **Mốc `07` có khả năng ước THẤP hơn giá live:** `Pop Chicken C.P.` (`80k` vs `124k` chưa VAT / `133,9k` đã VAT), `Chaokoh 1L` (`50,4k` vs `75k` chưa VAT), `Sốt phô mai` (`100k` vs `122,6k+` chưa VAT), `Hibiscus khô` (`135k` là giá *đài quả ngâm đường* `off_7d0db44e5961`; hoa khô `off_e44da9ab078b` tới `666,7k/kg` chưa rõ VAT), `Dilmah túi lọc` (`2.000 đ` vs `3.190–3.445 đ/túi`).
3. **Bẫy quy cách đã chặn:** `Cachaça 51` QKAWine là **700ml** (`642.857 đ/l`, đắt hơn mốc 1L); `Kahlúa` QKAWine là **750ml**; `Ritz` KAMEREO là **247g**; `DMK Mozzarella 2,5kg` La Bàn Food niêm yết **`165k/kg`** (`~412,5k/tảng`).
4. **Bẫy loại hàng đã chặn:** `Giffard Đào 1L` (`KOTA` `250k`) & `Monin Amaretto` (`CloudMart` `220k`) là **syrup không cồn**; `ICEHOT` là **kem thực vật**; `Trung Nguyên S` là **cà phê xay phin**; `Pizza Merci 14cm 160g` không thay được **`CUR8-ED FROM APERO`**.

### 4.4. Kịch bản liên hệ nhanh (xin giá sỉ, MOQ, phí ship & VAT cuối)
- **KAMEREO (`+84812463727` · 89 Nguyễn Hữu Cảnh, P. Thạnh Mỹ Tây, TP.HCM):** Xin báo giá hợp đồng tháng (ghi rõ VAT từng dòng, MOQ freeship Q.1) cho giỏ gom `LaVie 500ml`, `Schweppes Soda/Tonic/Sprite/Ginger Ale`, `Farm Best/Meito 7mm`, `Ritz 247g`, `Chanh/Cam/Xoài cắt`, `Prima Apple 100%/Cranberry 16%`, `Ngô F&G`, `Xúc xích NH Foods`, `Tài Lộc`, `Mlekovita UHT` (+ hỏi giá thùng `Pop Chicken C.P.`, `Gyoza`).
- **WINECELLAR.vn (`+84916733416` · phụ `+84904966009` · 188 Nguyễn Văn Thủ, P. Tân Định, TP.HCM):** Xin bảng giá On-Trade/Horeca (chính sách mua 5 tặng 1, hỗ trợ ly, đặt lịch nếm thử 4–6 chai) cho *Tavernello* trắng/đỏ/Spumante, *Cielo*, *Prince De Richemont Brut*, *Tini Prosecco*, *Osborne Vermouth 1L*.
- **Red Apron (`+842838228260` · phụ `+84901825800` · 2 Chu Mạnh Trinh, TP.HCM):** Xin bảng giá sỉ Horeca cho 4 chai vang đang dùng (*De Bortoli, Casillero Merlot, Gunderloch, L de Laroche*) + *Dolin White/Red*, *Luxardo Bitters*, *Georges XV*, *Bottega Brut* (xác nhận 750ml).
- **KOTA (`+84909420881` · phụ `+84779592999` · 152/15 Nguyễn Văn Thương, P. Thạnh Mỹ Tây, TP.HCM):** Xin giá đã gồm VAT (rõ `% VAT`, date lô hiện tại, MOQ freeship Q.1) cho *Tài Lộc*, *Mlekovita*, *Milklab 1L* (kiểm tra mã `27k`), *DaVinci Caramel*, *Torani Vanilla*, *Vải Prefer*, *ICEHOT*, *Chaokoh 1L*.
- **Vinbar (`+84907095295` · 10 Đường số 1, Cư Xá Đô Thành, Q.3, TP.HCM):** Xin giá sỉ thùng cho *Cozy Nhài 25 túi*, *Phúc Long Lài 25 túi*, *Tài Lộc*, *Rich's Creamer 454g*.
- **QKAWine (`+84363909636` · Hà Nội — liên vùng):** Chỉ gọi sau khi khảo đại lý HCM; hỏi rõ **tem nhập khẩu + HĐĐT GTGT**, **`vat_rate`**, xác nhận giá **`Hendrick's 1L` (`1.050k`)**, phí ship + bảo hiểm vỡ chai HAN → Q.1 cho *Patrón Reposado, Stoli 700ml, Monkey 47, Aperol 1L, Kahlúa 750ml, Giffard Amaretto Liqueur, Veuve Ambal Brut*.

## 5. Phụ Lục Kiểm Toán (`offer_id`, `raw_price`, `fetched_at` & SĐT)

<details><summary><strong>5.1. Dữ liệu API gốc của toàn bộ offer trong Bảng 2 (`HCM`)</strong></summary>

| `offer_id` | Nguyên liệu | `product_name` (nguyên văn API) | `brand` | `price_vat_basis` | Giá API gốc (`raw`/`up`/`tp`/`vr`) | NCC · SĐT | `fetched_at` |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| `off_f3050ed26ab9` | Torre Oria Sauv Blanc (750 ml) | Rượu vang Ý Tavernello Trebbiano Chardonnay Rubicone | `Tavernello` | `included_vat` | raw=`254100`, tp=`254100` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_e579745c084c` | Torre Oria Sauv Blanc (750 ml) | Rượu vang Ý Tini Trebbiano Chardonnay Rubicone | `Tini` | `included_vat` | raw=`254100`, tp=`254100` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_b42a7dc9aedb` | Torre Oria Sauv Blanc (750 ml) | Rượu vang Ý Cielo Chardonnay | `Cielo e Terra` | `included_vat` | raw=`254100`, tp=`254100` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_a1f7c873133e` | Torre Oria Cab Sauv (750 ml) | Rượu Vang Ý Tavernello Sangiovese Merlot Rubicone | `Tavernello` | `included_vat` | raw=`254100`, tp=`254100` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_8961392968e3` | Torre Oria Cab Sauv (750 ml) | Rượu vang Ý Cielo Merlot | `Cielo e Terra` | `included_vat` | raw=`254100`, tp=`254100` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_c6a32511d114` | Torre Oria Cab Sauv (750 ml) | Rượu Vang Pháp Château Guion Barrail Bordeaux 2023 | `Château Guion Barrail` | `included_vat` | raw=`330000`, tp=`330000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_7a29c4a47764` | Veuve Guillot Brut (750 ml) | Rượu Vang Ý Tavernello Organico Spumante Extra Dry | `Tavernello` | `included_vat` | raw=`363000`, tp=`363000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_b03fc57f8cd3` | Veuve Guillot Brut (750 ml) | Rượu Vang Sủi Prince De Richemont Brut Blanc De Blancs | `Prince De Richemont` | `included_vat` | raw=`385000`, tp=`385000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_38769a5af5b3` | Veuve Guillot Brut (750 ml) | Georges XV, Sparkling Brut | `Slaur Sardet` | `included_vat` | raw=`370000`, tp=`370000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_431b82a60444` | Botter Spumante Brut (750 ml) | Rượu Vang Ý Vigneti Romio Novebolle Romagna Spumante Extra Dry | `Vigneti Romio` | `included_vat` | raw=`363000`, tp=`363000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_b64e58245e7c` | Botter Spumante Brut (750 ml) | Rượu vang Ý Tini Prosecco | `Tini` | `included_vat` | raw=`435600`, tp=`435600` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_d16a2e73117b` | Botter Spumante Brut (750 ml) | Bottega, Millesimato Brut, Spumante Bianco | `Bottega` | `included_vat` | raw=`500000`, tp=`500000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_a41a14298149` | De Bortoli DB Chardonnay (750 ml) | De Bortoli, DB Winemaker Selection, Chardonnay, Riverina | `De Bortoli` | `included_vat` | raw=`660000`, tp=`660000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_9a0e06152438` | Casillero del Diablo Merlot (750 ml) | Concha Y Toro, Casillero Del Diablo Reserva Merlot, Central Valley | `Concha y Toro` | `included_vat` | raw=`630000`, tp=`630000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_26dfc5b6ab53` | Gunderloch Fritz's Riesling (750 ml) | Gunderloch, Fritz Riesling Fruity, Rheinhessen | `Gunderloch` | `included_vat` | raw=`810000`, tp=`810000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_7246e2a6d7da` | L de Laroche Pinot Noir (750 ml) | L de Laroche Pinot Noir, IGP d'Oc | `Domaine Laroche` | `included_vat` | raw=`660000`, tp=`660000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_8bc760dbc260` | Glenfiddich 12 YO (700 ml) | Rượu Glenfiddich 12 Năm: Giá, Hương Vị & Mua Chính Hãng | `Glenfiddich` | `unknown` | raw=`1054000` | Rượu VN (retail) · `+84946680186` | `2026-12-30` |
| `off_798288b6ef01` | Glenfiddich 12 YO (700 ml) | Rượu Whisky Glen Moray Our Classic | `Glen Moray` | `included_vat` | raw=`968000`, tp=`968000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_5f98ad938c1c` | Mancino Bianco (750 ml) | Rượu Osborne Vermouth Nordesía Vermú | `Bodegas Osborne` | `included_vat` | raw=`770000`, tp=`770000` | WINECELLAR.vn · `+84916733416` | `2026-12-30` |
| `off_1fd21c5c647e` | Mancino Bianco (750 ml) | Dolin, Vermouth de Chambery White 75cl | `Dolin` | `included_vat` | raw=`690000`, tp=`690000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_cd2587163758` | Mancino Rosso (750 ml) | Dolin, Vermouth de Chambery Red 75cl | `Dolin` | `included_vat` | raw=`690000`, tp=`690000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_0e32e7074e24` | Aperol (1 L) | Luxardo, Spritz Aperitivo 1L | `Luxardo` | `included_vat` | raw=`840000`, tp=`840000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_7e8dfd6bb19f` | Disaronno Amaretto (700 ml) | Luxardo, Amaretto di Saschira 1L | `Luxardo` | `included_vat` | raw=`1010000`, tp=`1010000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_1057581464ea` | Fee Brothers Bitter (150 ml) | Luxardo, Bitters Sour Cherry, 20cl | `Luxardo` | `included_vat` | raw=`800000`, tp=`800000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_3f211f267f9b` | Fee Brothers Bitter (150 ml) | Luxardo, Bitters Orange, 20cl | `Luxardo` | `included_vat` | raw=`800000`, tp=`800000` | Red Apron · `+842838228260` | `2026-12-30` |
| `off_4f9823fc63f9` | LaVie 500ml (thùng 24) | [Thùng] Nước Khoáng La Vie 500ml x 24 Chai | `La Vie` | `excluded_vat` | raw=`75000`, up=`75000`, tp=`81000`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_2b73cacd9862` | LaVie 500ml (thùng 24) | Nước khoáng Lavie 500ml (24 chai/thùng) | `La Vie` | `included_vat` | raw=`95000`, tp=`95000` | An Bình Phát · `+84865666706` | `2026-12-30` |
| `off_0849ee0bd7f9` | Schweppes Club Soda (320ml × 24) | [Thùng] Nước Soda Có Gas Schweppes 320ml x 24 Lon | `Schweppes` | `excluded_vat` | raw=`145000`, up=`145000`, tp=`156600`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_655fe41c9577` | Schweppes Club Soda (320ml × 24) | [Thùng] Nước Soda Có Gas Aquafina 320ml x 24 Lon | `Aquafina` | `excluded_vat` | raw=`139000`, up=`139000`, tp=`150120`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_189ebb2b1082` | Sprite (320ml × 24) | [Thùng] Sprite 320ml x 24 Lon | `Sprite` | `excluded_vat` | raw=`172000`, up=`172000`, tp=`185760`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_488e434b2c01` | Schweppes Tonic (320ml × 24) | [Thùng] Schweppes Tonic 320ml x 24 Lon | `Schweppes` | `excluded_vat` | raw=`163000`, up=`163000`, tp=`176040`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_070cd28ecd09` | Schweppes Ginger Ale (320ml × 24) | [Thùng] Schweppes Dry Ginger Ale 320ml x 24 Lon | `Schweppes` | `excluded_vat` | raw=`198000`, up=`198000`, tp=`213840`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_882e11a91ebe` | Singha Soda (325ml × 24) | [Thùng] Nước Soda Có Gas Singha 325ml x 24 Chai | `Singha` | `excluded_vat` | raw=`209000`, up=`209000`, tp=`225720`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_f8fd064509e4` | Saigon Special (330ml × 24) | [Thùng] Bia Saigon Special Lon 330ml x 24 Lon | `Saigon Special` | `excluded_vat` | raw=`331000`, up=`331000`, tp=`364100`, vr=`10%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_698f7ee73167` | Saigon Special (330ml × 24) | [Thùng] Bia Saigon Lager Lon 330ml x 24 Lon | `Saigon Lager` | `excluded_vat` | raw=`265000`, up=`265000`, tp=`291500`, vr=`10%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_534e3b71c4c7` | Hạt cà phê blend rang mộc | Cà Phê Phin Trung Nguyên Chinh Phục S 500G | `Trung Nguyên` | `excluded_vat` | raw=`79000`, up=`79000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_7e56abcb4ef5` | Hạt cà phê blend rang mộc | Cà Phê Chữ S Trung Nguyên Xay Sẵn 500g | `Trung Nguyên` | `excluded_vat` | raw=`84500`, up=`84500`, tp=`91260`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_3cc638504e43` | Sữa đặc NSPM (1.284g × 12) | [Thùng] Sữa Đặc Ngôi Sao Phương Nam Xanh Biển 1284g x 12 Hộp | `Ngôi Sao Phương Nam` | `excluded_vat` | raw=`669000`, up=`669000`, tp=`722520`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_e3d8df2c5dc4` | Sữa đặc NSPM (1.284g × 12) | Tài Lộc Sữa Đặc 1,284kg | `Vinamilk` | `excluded_vat` | raw=`48000`, up=`48000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_e40082ad8513` | Sữa đặc NSPM (1.284g × 12) | [Thùng] Sữa Đặc Tài Lộc Vinamilk 1284g x 12 Hộp | `Tài Lộc` | `excluded_vat` | raw=`579000`, up=`579000`, tp=`625320`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_b91f242e8538` | Sữa tươi Dalatmilk | Sữa Tươi Thanh Trùng Dalat Milk 950ml | `Đà Lạt Milk` | `excluded_vat` | raw=`39500`, up=`39500`, tp=`42660`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_92a8d27ce01b` | Sữa tươi Dalatmilk | Sữa Tươi Milklab 1L / Sữa Tiệt Trùng Nguyên Kem | `Milklab` | `excluded_vat` | raw=`27000`, up=`27000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_0734ff0afd81` | Sữa tươi Dalatmilk | [Thùng] Sữa Tiệt Trùng Mlekovita 3.5% Béo 1L x 12 Hộp | `Mlekovita` | `excluded_vat` | raw=`345000`, up=`345000`, tp=`372600`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_11811105307a` | Sữa Meiji 3,9% (Add-on) | [Thùng] Sữa Tươi Thanh Trùng Nguyên Chất 3.9% Chất Béo Meiji 946ml x 12 Hộp | `Meiji` | `excluded_vat` | raw=`597000`, up=`597000`, tp=`644760`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_dba93f08a3ed` | Kem sữa Rich's 35% | [Thùng] Kem Béo Thực Vật ICEHOT 454g x 24 Hộp | `Icehot` | `excluded_vat` | raw=`725000`, up=`725000`, tp=`783000`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_5eb5e2d8bada` | Kem sữa Rich's 35% | Kem béo thực vật RICHS – ICEHOT 454g (Mẫu mới) | `Rich's` | `excluded_vat` | raw=`32000`, up=`32000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_8cb42b197270` | Kem sữa Rich's 35% | Kem Sữa Whipping Millac Gold 1L | `Millac` | `unknown` | raw=`115000` | CloudMart · `+84869009024` | `2026-12-29` |
| `off_8ef7e71e5820` | Monin Syrup (700 ml) | Sirô Vani Pháp Torani Classic 750ml | `Torani` | `excluded_vat` | raw=`178000`, up=`178000`, tp=`195800`, vr=`10%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_c87c84810b9c` | Monin Syrup (700 ml) | Syrup Davinci Caramel 750ml | `DaVinci` | `excluded_vat` | raw=`185000`, up=`185000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_65136cd80492` | Monin Syrup (700 ml) | SIRO CHOCOLATE MAMA ROSA 700ML (MUA 12 CHAI GIẢM 2K/CHAI) — SIRO CHOCOLATE MAMA ROSA 700ML | `Mama Rosa` | `included_vat` | raw=`56000`, tp=`56000` | Vinbar · `+84907095295` | `2026-12-29` |
| `off_562ba515ec8e` | Bột Cacao | Bột Cacao Boduo 1kg (Gói) | `Boduo` | `unknown` | raw=`140000` | CloudMart · `+84869009024` | `2026-12-29` |
| `off_7cc5e1930f10` | Bột Cacao | BỘT CACAO LỘC PHÁT 1KG (12 GÓI / THÙNG) (MUA 12 GÓI GIẢM 5K/GÓI) | `Lộc Phát` | `included_vat` | raw=`186000`, tp=`186000` | Vinbar · `+84907095295` | `2026-12-29` |
| `off_39a98ede722b` | Nước cốt dừa Chaokoh (1 L) | [Thùng] Nước Cốt Dừa Xim Mom Cooks 400ml x 24 Lon | `Mom Cooks` | `excluded_vat` | raw=`672000`, up=`672000`, tp=`725760`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_db01b0de5f9a` | Nước cốt dừa Chaokoh (1 L) | Nước cốt dừa Thái Chaokoh 1L | `Chaokoh` | `excluded_vat` | raw=`75000`, up=`75000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_48eb1fa68c4e` | Trà túi lọc (Earl Grey / Jasmine) | TRÀ TÚI LỌC COZY NHÀI 25 TÚI/ 50GR (MUA 36 HỘP GIẢM 2K/HỘP) | `Cozy` | `included_vat` | raw=`34000`, tp=`34000` | Vinbar · `+84907095295` | `2026-12-29` |
| `off_cf8f7a4ad232` | Trà túi lọc (Earl Grey / Jasmine) | TRÀ TÚI LỌC PHÚC LONG LÀI 50GR ( 25 GÓI x 2GR ) (MUA 20 HỘP GIẢM 2K/HỘP) | `Phúc Long` | `included_vat` | raw=`38000`, tp=`38000` | Vinbar · `+84907095295` | `2026-12-29` |
| `off_fe2985ee2035` | Trà túi lọc (Earl Grey / Jasmine) | Trà Dilmah Bá Tước 2g x 100 Gói | `Dilmah` | `excluded_vat` | raw=`319000`, up=`319000`, tp=`344520`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_22df572ac1ec` | Đường cát / đường mía | Đường Sạch Cô Ba Bao 12kg | `Biên Hòa` | `excluded_vat` | raw=`305000`, up=`305000`, tp=`329400`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_b51a82c46382` | Đường cát / đường mía | Đường Tinh Luyện Long An 1kg | `Long An` | `excluded_vat` | raw=`27000`, up=`27000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_426e9e543624` | Hoa Hibiscus khô | Hoa Atiso đỏ ( Hibicus) ngâm đường Wonderful 950g – Lon | `Wonderful` | `unknown` | raw=`90000` | CloudMart · `+84869009024` | `2026-12-29` |
| `off_009a95711eb9` | Ocean Spray Cranberry (1 L) | [Thùng] Nước Ép Nam Việt Quất Prima 16% 1L x 12 Hộp | `Prima` | `excluded_vat` | raw=`495000`, up=`495000`, tp=`544500`, vr=`10%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_48714012ff47` | Ceres Apple / Rambutan (1 L) | [Thùng] Nước Ép Táo Prima 100% 1L x 12 Hộp | `Prima` | `excluded_vat` | raw=`474000`, up=`474000`, tp=`511920`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_d00ae8e9ea7c` | Ceres Apple / Rambutan (1 L) | [Thùng] Nước Ép Táo 100% Nguyên Chất Hortex 1L x 12 Hộp | `Hortex` | `excluded_vat` | raw=`679000`, up=`679000`, tp=`733320`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_dfcc10186ee4` | Chanh không hạt (Lime) | Chanh Không Hạt (Lime) Miền Tây Cỡ Vừa | `—` | `excluded_vat` | raw=`17000`, up=`17000`, tp=`17850`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_23e3759d235a` | Chanh không hạt (Lime) | Chanh Không Hạt (Lime) Miền Tây Loại 1 | `—` | `excluded_vat` | raw=`21000`, up=`21000`, tp=`22050`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_73bedfdd4cdd` | Cam tươi (vắt nước) | Cam Sành Vắt Nước Miền Tây | `—` | `excluded_vat` | raw=`19000`, up=`19000`, tp=`19950`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_ca89189f5d1c` | Cam tươi (vắt nước) | Cam Sành Miền Tây Cỡ Vừa | `—` | `excluded_vat` | raw=`24000`, up=`24000`, tp=`25200`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_df6d9c66530f` | Táo tươi (ép) | Táo Xanh Phan Rang | `—` | `excluded_vat` | raw=`37000`, up=`37000`, tp=`38850`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_6b41a3b15145` | Táo tươi (ép) | Táo Đá | `—` | `excluded_vat` | raw=`45000`, up=`45000`, tp=`47250`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_56fd5cae17cc` | Dứa / thơm tươi | Thơm Nguyên Trái Loại Thường | `—` | `excluded_vat` | raw=`15000`, up=`15000`, tp=`15750`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_005a402bce59` | Xoài (Soft Signal) | Xoài Cắt Sẵn Kamereo 200g | `Kamereo` | `excluded_vat` | raw=`16500`, up=`16500`, tp=`17325`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_1a8b6e08a44b` | Xoài (Soft Signal) | Xoài Cát Chu Miền Tây | `—` | `excluded_vat` | raw=`55000`, up=`55000`, tp=`57750`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_bdea344d57fe` | Vải thiều lon (565 g) | Vải Thiều Ngâm Nước Đường Prefer 565gr (Lô mới) | `Prefer` | `excluded_vat` | raw=`40000`, up=`40000` | KOTA (ANN) · `+84909420881` | `2026-12-30` |
| `off_beee757ab411` | Vải thiều lon (565 g) | [Thùng] Vải Thiều Ngâm Đường FoodClub 565g x 12 Lon | `FoodClub` | `excluded_vat` | raw=`510000`, up=`510000`, tp=`550800`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_1d9083dcebee` | Lòng trắng trứng | Trứng Gà QL 60g Thùng 150 Quả | `QL Eggs` | `excluded_vat` | raw=`420000`, up=`420000`, tp=`441000`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_a382416e55b4` | Khoai tây chiên đông lạnh | [Thùng] Khoai Tây Cắt Thẳng Đông Lạnh Meito 7mm 2.5kg x 4 Gói | `V-Safefood` | `excluded_vat` | raw=`529000`, up=`529000`, tp=`571320`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_594e4d04615c` | Khoai tây chiên đông lạnh | [Thùng] Khoai Tây Cắt Thẳng Đông Lạnh Farm Best 1kg x 10 Gói | `Farm Best` | `excluded_vat` | raw=`590000`, up=`590000`, tp=`637200`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_a0258f66d1f3` | Khoai tây chiên đông lạnh | Khoai tây răng cưa Hychoice AA Cọng 9 | `Hychoice` | `unknown` | raw=`41040` | La Bàn Food · `+84935917037` | `2026-12-30` |
| `off_0605e7d4fc48` | Pop Chicken C.P. | Gà Chiên Popcorn Đông Lạnh CP 1kg | `CP` | `excluded_vat` | raw=`124000`, up=`124000`, tp=`133920`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_425123e989d4` | Xúc xích cocktail xông khói | Xúc Xích Standard Xông Khói Đông Lạnh NH Foods 500g | `NH Foods Vietnam / Nipponham Vietnam / Con Heo Vàng` | `excluded_vat` | raw=`53000`, up=`53000`, tp=`57240`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_51b423d2f495` | Xúc xích cocktail xông khói | Xúc Xích Gà Đông Lạnh Le Gourmet 500g | `Le Gourmet` | `excluded_vat` | raw=`65000`, up=`65000`, tp=`70200`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_84535db582f5` | Xúc xích cocktail xông khói | Xúc Xích Cocktail Đông Lạnh Le Gourmet Gói 500g | `Le Gourmet` | `excluded_vat` | raw=`79500`, up=`79500`, tp=`85860`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_d76c35f642dd` | Gyoza Ajinomoto (760 g) | [Thùng] Bánh Xếp Nhật Gyoza Ajinomoto Heo Và Gà 760g x 10 Gói | `Ajinomoto` | `excluded_vat` | raw=`1995000`, up=`1995000`, tp=`2154600`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_93e732da8a12` | Edamame nguyên trái | Đậu Nành Nhật Loại Trái Đông Lạnh Edamame 1kg | `Edamame` | `excluded_vat` | raw=`95000`, up=`95000`, tp=`99750`, vr=`5%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_9b2600c9e313` | Ngô ngọt đóng lon (400 g) | Ngô Ngọt Nguyên Hạt Đóng Lon F&G 15 Oz 450g | `F&G Food` | `excluded_vat` | raw=`16500`, up=`16500`, tp=`17820`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_f7d984e99328` | Ngô ngọt đóng lon (400 g) | [Thùng] Ngô Ngọt Nguyên Hạt Đóng Hộp Doveco 380g x 24 Hộp | `Doveco` | `excluded_vat` | raw=`349000`, up=`349000`, tp=`376920`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_875770732c54` | Sốt phô mai (Nachos) | [Thùng] Xốt Phô Mai Caesar Ajinomoto 1.04kg x 8 Chai | `Ajinomoto` | `excluded_vat` | raw=`1020000`, up=`1020000`, tp=`1101600`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_40e2ad19d330` | Sốt phô mai (Nachos) | [Thùng] Nước Xốt Phô Mai Kewpie 1L x 9 Chai | `Kewpie` | `excluded_vat` | raw=`1559000`, up=`1559000`, tp=`1683720`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_c27527e9ef0e` | Phô mai Mozzarella | Phô mai tảng Mozzarella DMK 2.5kg | `DMK` | `unknown` | raw=`165000` | La Bàn Food · `+84935917037` | `2026-12-30` |
| `off_f71b35a4c9d0` | Phô mai Mozzarella | Phô Mai Mozzarella Bào Bottega Zelachi 1kg | `Zelachi` | `excluded_vat` | raw=`218000`, up=`218000`, tp=`235440`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_962c61abaded` | Phô mai Camembert (125 g) | Phô Mai Petit Camembert 50% Chất Béo President 125g | `Président` | `excluded_vat` | raw=`89000`, up=`89000`, tp=`96120`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_2750d13d37b9` | Bánh quy Ritz (118 g) | [Thùng] Bánh Quy Mặn Ritz 247g x 10 Hộp | `Ritz` | `excluded_vat` | raw=`430000`, up=`430000`, tp=`464400`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |
| `off_eb2a8bf4e0d8` | Bánh quy Ritz (118 g) | [Thùng] Bánh Quy Lúa Mì AFC 172g x 16 Hộp | `AFC` | `excluded_vat` | raw=`369000`, up=`369000`, tp=`398520`, vr=`8%` | KAMEREO · `+84812463727` | `2026-12-29` |

</details>

<details><summary><strong>5.2. Dữ liệu API gốc của `QKAWine` (`HAN`, `+84363909636`, `excluded_vat`)</strong></summary>

| `offer_id` | `product_name` | `brand` | Quy cách | Giá `raw`/`up` (chưa VAT) | `fetched_at` | Link |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `off_4207bd8c7b93` | Gin Hendrick’s 1L | `Hendrick's Gin` | `1000ml` | `1050000` | `2026-12-30` | [Xem](https://qkawine.com/gin-hendricks-1l) |
| `off_dd1b8171d736` | Patron Reposado | `Patrón` | `750ml` | `1450000` | `2026-12-30` | [Xem](https://qkawine.com/patron-reposado) |
| `off_2998c891024c` | Rượu Stolichnaya Vodka 700ml | `Stolichnaya` | `700ml` | `265000` | `2026-12-30` | [Xem](https://qkawine.com/stolichnaya-vodka-700ml) |
| `off_039c025e7192` | Rượu Stolichnaya Vodka 500ml | `Stolichnaya` | `500ml` | `180000` | `2026-12-30` | [Xem](https://qkawine.com/stolichnaya-vodka-500ml) |
| `off_319e30910c28` | Gin Monkey 47 | `Monkey 47` | `500ml` | `1450000` | `2026-12-30` | [Xem](https://qkawine.com/gin-monkey-47) |
| `off_bb5cb5582e1c` | Aperol 1L | `Aperol` | `1000ml` | `550000` | `2026-12-30` | [Xem](https://qkawine.com/aperol-1l) |
| `off_6442ca572006` | Rượu Aperol Aperitivo Ý | `Campari Group` | `750ml` | `500000` | `2026-12-30` | [Xem](https://qkawine.com/ruou-aperol-aperitivo-y) |
| `off_ae8c8ef6999c` | Kahlua Coffee | `Kahlua` | `750ml` | `420000` | `2026-12-30` | [Xem](https://qkawine.com/kahlua-coffee) |
| `off_ed54ad14e6e9` | De Bortoli DB Family Selection Chardonnay Riverina | `De Bortoli DB` | `750ml` | `400000` | `2026-12-30` | [Xem](https://qkawine.com/de-bortoli-db-family-selection-chardonnay-riverina) |
| `off_3e72fdc248a0` | De Bortoli The Accomplice Chardonnay Riverina | `De Bortoli DB` | `750ml` | `380000` | `2026-12-30` | [Xem](https://qkawine.com/de-bortoli-the-accomplice-chardonnay-riverina) |
| `off_c8de538c79f9` | Flor de Cana Extra Seco 4 năm | `Flor de Cana` | `700ml` | `360000` | `2026-12-30` | [Xem](https://qkawine.com/flor-de-cana-extra-seco-4-nam) |
| `off_7b3c37df1001` | Flor de Cana 7 năm | `Flor de Cana` | `700ml` | `600000` | `2026-12-30` | [Xem](https://qkawine.com/flor-de-cana-7-nam) |
| `off_55c91f4a781d` | Rượu Angostura Bitters | `Angostura` | `200ml` | `360000` | `2026-12-30` | [Xem](https://qkawine.com/ruou-angostura-bitters) |
| `off_208262e75641` | Gin Greenall’s Original London Dry | `Greenall's Gin` | `700ml` | `370000` | `2026-12-30` | [Xem](https://qkawine.com/gin-greenalls-original-london-dry) |
| `off_7b2132ed588a` | Evan Williams Black | `Evan Williams` | `750ml` | `400000` | `2026-12-30` | [Xem](https://qkawine.com/evan-williams-black) |
| `off_18234f6c184f` | Rượu Grant’s Triple Wood 700ml | `Grant's` | `700ml` | `350000` | `2026-12-30` | [Xem](https://qkawine.com/ruou-grants-triple-wood-700ml) |
| `off_0b9bd2d39e08` | Tequila Lunazul Blanco | `Lunazul` | `750ml` | `580000` | `2026-12-30` | [Xem](https://qkawine.com/tequila-lunazul-blanco) |
| `off_6e372bec710a` | Rượu mùi Cointreau (700ml/40%) | `Cointreau` | `700ml` | `500000` | `2026-12-30` | [Xem](https://qkawine.com/ruou-mui-cointreau-700ml) |
| `off_88ae613a2c68` | Cachaca 51 | `Cachaca` | `700ml` | `450000` | `2026-12-30` | [Xem](https://qkawine.com/cachaca-51) |
| `off_cf101546a347` | Giffard Amaretto Liqueur | `Giffard & Cie` | `700ml` | `430000` | `2026-12-30` | [Xem](https://qkawine.com/giffard-amaretto-liqueur) |
| `off_3409f8ea8a50` | Liqueur Giffard Peach Đào | `Giffard` | `700ml` | `400000` | `2026-12-30` | [Xem](https://qkawine.com/liqueur-giffard-peach-dao) |
| `off_6ba7bf5eca74` | Veuve Ambal Méthode Traditionnelle Blanc De Blancs | `Veuve Ambal` | `750ml` | `365000` | `2026-12-30` | [Xem](https://qkawine.com/veuve-ambal-methode-traditionnelle-blanc-de-blancs) |
| `off_2f4a637d2828` | Rượu Reyka Vodka Small Batch 700ml | `Reyka Vodka` | `700ml` | `1000000` | `2026-12-30` | [Xem](https://qkawine.com/reyka-vodka-small-batch-700ml) |
| `off_0d4c72a925a9` | Glenfiddich 12 năm | `Glenfiddich` | `700ml` | `1050000` | `2026-12-30` | [Xem](https://qkawine.com/glenfiddich-12-nam-700ml) |
| `off_e383a162d06e` | Balvenie 12 năm Double Wood | `Balvenie` | `700ml` | `1850000` | `2026-12-30` | [Xem](https://qkawine.com/balvenie-12-nam-double-wood) |
| `off_979cefa390fa` | Rum Sailor Jerry Spiced | `Sailor Jerry` | `700ml` | `750000` | `2026-12-30` | [Xem](https://qkawine.com/rum-sailor-jerry-spiced) |
| `off_08e28eca7285` | Mancino Vermouth Secco | `Mancino Vermouth` | `700ml` | `600000` | `2026-12-30` | [Xem](https://qkawine.com/mancino-vermouth-secco) |

</details>
