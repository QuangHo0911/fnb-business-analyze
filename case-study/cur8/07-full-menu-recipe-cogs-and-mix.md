# Mô Hình Recipe & COGS Bottom-Up Toàn Bộ Menu + Tỷ Trọng Doanh Thu: CUR8 Saigon

**Ngày cập nhật:** 28/12/2026 *(v1.2 — đính chính `LEAVE ME ALONE` đang bán + cả **3 Pizzetta & 4 Pasta** đều là đồ **đông lạnh Apero**, tạm lấy giá tham khảo **Pizza 4P's đông lạnh**)*  
**Dữ liệu CSV chuẩn hóa:** [`data/cur8-recipe-cogs.csv`](./data/cur8-recipe-cogs.csv) (**107 dòng active**, bao phủ toàn bộ 102 dòng trong [`data/cur8-menu-items.csv`](./data/cur8-menu-items.csv)).

> **Lịch sử đính chính & cam kết chống chế số (Zero Fudging):**
> - **`v1.1` (28/12/2026):** `LEAVE ME ALONE` (`230k`) **vẫn đang bán** (gạch ngang là thiết kế menu) → đưa vào trung bình `Signature Cocktail` (**4 món**). 3 món `Pizzetta` chuyển sang giá bán lẻ **Pizza 4P's đông lạnh** (`Shopee Mall`: `130,68k` / `142,02k` / `176,04k`).
> - **`v1.2` (28/12/2026):** Xác nhận **4 món `Pasta` cũng nhập đông lạnh từ Apero** → chuyển toàn bộ sang giá bán lẻ chính hãng **Pizza 4P's Bolognese đông lạnh (`365g = 143,10k`, `pizza4ps_officialstore`)**. *(Không tự cộng thêm cho `Truffle Pici`; lưu ý kênh siêu thị/đại lý dòng `Bolognese` bán `180–200k` và vị cua kem `230–260k` — độ nhạy B2B `-30%` & `-40%` tách riêng ở Mục 6.)*
> - **Toàn bộ định lượng khác** lấy từ công thức thật (`iba-world.com` cho 8 Classic, cafe VN, chuẩn khẩu phần bar `125g` Camembert, `150g` gyoza, `180g` popcorn/edamame/sausage, `250g` fries, tỷ lệ thu hồi nước ép) × **giá thật thị trường VN**. Không chỉnh số để ép khớp `25%`.

---

## 1. Nguồn Đơn Giá Nguyên Liệu Bổ Sung Ngoài 39 SKU Cũ (`[T2: Proxy]`)

| Nhóm | Nguyên liệu | Quy cách & Giá tham khảo VN (điểm giữa dùng tính) | Nguồn đối chiếu |
| :--- | :--- | :--- | :--- |
| Rượu pha chế Classic | `Cachaça 51` | `1L`: `480–600k` (**`540k`**) | `ruoutaychinhhang.com` |
| Rượu pha chế Classic | `Cointreau` | `700ml`: `400–650k` (**`525k`**) | `ruoutot.net`, `sanhruou.com` |
| Rượu pha chế Classic | `Kahlúa` | `700ml`: `410–550k` (**`480k`**) | `mrcaomart.vn`, `ruoungocthanh.vn` |
| Rượu pha chế Signature | `Disaronno Amaretto` | `700ml`: `630–750k` (**`690k`**) | `ruouphache.com.vn`, `ruoungoaiald.com` |
| Bitters | `Angostura` / `Fee Brothers` | `200ml`: `350–450k` (**`400k`**) / `150ml`: `500–600k` (**`550k`**) | `sanhruou.com`, `wineandfood.vn` |
| Mixer / Nước / Đá | `Schweppes Tonic` / `Ginger Ale` / `Club Soda` | `24×320ml`: `165–190k` (**`177,5k`**) / `175–230k` (**`202,5k`**) / `140–220k` (**`180k`**) *(Lưu ý: Fever-Tree `24×200ml` = `1.000–1.200k`!)* | `webtaphoa.vn`, `cuongquat.com` |
| Nước / Đá | `LaVie 500ml` / Đá viên & đá bar | `24×500ml`: `83–96k` (**`89,5k`**); đá bi **`1,5k/kg`**, đá bar vuông **`2,0k/kg`** | `lavie.com.vn`, `xuongnuocda.com` |
| Café & Sữa | Blend rang mộc / `NSPM` / `Dalatmilk` / `Rich's 35%` | `180–210k/kg` (**`195k`**); `NSPM 1,284kg`: `~780k/12` (**`50,6k/kg`**); `Dalatmilk 220ml×48`: `~435k` (**`41,2k/L`**); `Rich's 1L`: **`130k`** | `arockacoffee.com`, `websosanh.vn`, `cuongquat.com` |
| Syrup / Trà / Cacao / Dừa | `Monin 700ml` / `Cacao` / `Chaokoh 1L` / Trà túi lọc | `195–210k` (**`202,5k`**); `120–160k/kg` (**`140k`**); `~605k/12` (**`50,4k/L`**); `35–65k/25 túi` (**`2,0k/túi`**) | `cuongquat.com`, `shopee.vn`, `kamereo.vn` |
| Thảo mộc / Trái cây / Ép | Chanh, cam, táo, dứa, xoài, vải lon, `Ocean Spray`, `Ceres`, `Lapsang`, `Hibiscus`, lòng trắng trứng | Chanh **`25k/kg`**, cam **`32,5k/kg`**, táo **`47,5k/kg`**, dứa **`14,5k/kg`**, xoài cắt **`95k/kg`**, vải `565g` **`43,5k`**, `Ocean Spray` **`102,5k/L`**, `Ceres` **`67,5k/L`**, `Lapsang` **`500k/kg`**, `Hibiscus` **`135k/kg`**, lòng trắng **`57,5k/kg`** | `kamereo.vn`, `atlasfinefood.com`, `lsplace.com.vn`, `amazingon.vn` |
| **Pizza đông lạnh (`APERO` proxy)** | **Pizza 4P's đông lạnh (`Shopee Mall`)** | `Margherita 267g`: **`130,68k`** · `Salami 285g`: **`142,02k`** · trần vị mặn/hải sản `285–315g`: **`176,04k`** *(nửa bánh `74–77k`)* | `shopee.vn` (`pizza4ps_officialstore`) |
| **Pasta đông lạnh (`APERO` proxy)** | **Pizza 4P's Mì Ý đông lạnh (`Shopee Mall`)** | `Bolognese 365g`: **`143,10k`** *(kênh đại lý/siêu thị: Bolognese `180–200k`, kem cua `230–260k`)* | `shopee.vn` (`pizza4ps_officialstore`) |
| Bar Bites | `C.P. Popcorn`, xúc xích cocktail, `Gyoza Ajinomoto`, khoai tây, `Edamame`, `Tortilla`, `Bắp lon`, `Sốt phô mai`, `Camembert 125g`, `Ritz` | `Popcorn` **`80k/kg`**, XX cocktail **`135k/kg`**, `Gyoza 760g` **`199,5k`**, fries **`74k/kg`**, `Edamame` **`95k/kg`**, `Tortilla 450g` **`65k`**, bắp **`25k/400g`**, sốt phô mai **`100k/kg`**, `Camembert 125g` **`95k`** sỉ (`104–140k` lẻ), `Ritz 118g` **`29k`** | `kamereo.vn`, `nguyenhafood.vn`, `mrcaomart.vn`, `websosanh.vn` |
| Bakery B2B TP.HCM | `Cookie`, `Miso Cookie`, `Croissant`, `Mushroom Pie` | `Cookie` **`16k`** *(NY cookie `25–40k`)*, `Miso Cookie` **`20k`**, `Croissant` **`23k`**, `Mushroom Pie` **`40k`** | `emberfoods.vn`, `teabreaksg247.com` |

---

## 2. Tổng Hợp COGS % Trung Bình Theo 16 Danh Mục (`107/107` Món `Active`)

| Danh mục | Số món | COGS TB *(v1.2)* | Min – Max % | Nếu sỉ Horeca `-15%` rượu/vang & B2B `-30%` đồ đông lạnh Apero |
| :--- | :---: | :---: | :---: | :---: |
| **Signature Cocktail** | `4` | **`29,3%`** | `21,8% – 39,4%` | `25,2%` |
| **Classic Cocktail** | `8` | **`22,2%`** | `13,8% – 44,4%` | `19,1%` |
| **Mocktail** | `3` | **`5,5%`** | `4,5% – 7,1%` | `5,5%` |
| **Straight Pour** | `16` | **`23,7%`** | `12,8% – 52,6%` | `20,1%` |
| **Bottle Service** | `17` | **`30,9%`** | `21,5% – 46,6%` | `26,5%` |
| **Wine & Bubbles (GLS)** | `3` | **`53,7%`** | `43,8% – 73,5%` | `45,7%` |
| **Wine & Bubbles (BTL)** | `10` | **`38,3%`** | `27,7% – 61,9%` | `32,5%` |
| **RTD & Beer** | `4` | **`13,9%`** | `9,3% – 18,0%` | `13,3%` |
| **Junbucha** | `3` | **`65,4%`** | `65,4% – 65,4%` | `65,4%` |
| **Food (Apero Pasta)** | `4` | **`70,7%`** | `69,8% – 73,4%` | **`49,5%`** *(B2B `-30%`)* |
| **Food (Apero Pizzetta)** | `3` | **`56,6%`** | `54,6% – 59,7%` | **`39,6%`** *(B2B `-30%`)* |
| **Bar Bites & Fresh** | `8` | **`27,8%`** | `13,0% – 44,7%` | `27,8%` |
| **Bakery** | `4` | **`35,2%`** | `32,0% – 40,0%` | `35,2%` |
| **Juice** | `5` | **`24,4%`** | `4,8% – 47,7%` | `24,4%` |
| **Coffee & Tea** | `12` | **`10,6%`** | `2,4% – 17,0%` | `10,6%` |
| **Add-on** | `3` | **`33,2%`** | `23,2% – 38,6%` | `33,2%` |

*Nhận xét kinh tế học quan trọng:* Apero bán mì tươi tại quán ~`190k/phần`. Nếu CUR8 mua sỉ đông lạnh ở mức **chiết khấu `30%–40%` dưới giá lẻ Pizza 4P's** (`~86–100k` cho Pasta, `~91–123k` cho Pizzetta), thì COGS thực mảng Apero của CUR8 nằm khoảng **`40%–50%`** *(cao gấp đôi phương án tự nấu cũ `16–23%`, đổi lại chỉ cần 1 nhân sự bếp + 2 tủ đông + lò nướng)*.

---

## 3. Bảng Recipe & COGS Chi Tiết Toàn Bộ 107 Dòng Menu

### 3.1. Signature Cocktail

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| HONEY, I'M OFFLINE | `250` | 45ml Monkey Shoulder + 15ml ginger-honey shrub + 15ml cinn. blood orange syrup + 20ml lime (60g) + 2ml Lemon Bitter + dried chilli + 250g ice | `73,6` | **`29,4%`** | Menu p1 + bar ratio [T2/T3] |
| LEAVE ME ALONE | `230` | 45ml Lunazul (2g Lapsang) + 20ml mandarin-jasmine cordial + 20ml apple juice + 20ml salted kumquat foam + 2ml Cherry Bitter + 15ml lime + ice | `50,1` | **`21,8%`** | Menu p1 (design strikethrough; still active) + bar ratio [T2/T3] |
| STONE FREE | `250` | 40ml Another Hendrick's + 15ml Mancino Bianco + 15ml Giffard Apricot + 20ml rambutan juice (Ceres proxy) + 15ml peach-sakura shrub + 15ml lime + kaffir + 60ml soda + ice | `98,5` | **`39,4%`** | Menu p1 + bar ratio [T2/T3] |
| JAZZ AFTER DARK | `230` | 30ml Campari (1L) + 30ml Mancino Rosso (3g coffee infuse) + 15ml Disaronno Amaretto + 60ml carb. coconut-jasmine + 250g ice | `60,9` | **`26,5%`** | Menu p1 + bar ratio [T2/T3] |

### 3.2. Classic Cocktail

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Old Fashioned | `220` | IBA: 45ml Evan Williams Bourbon + 1 sugar cube (5g) + 2ml Angostura + orange twist + clear ice (150g) | `31,0` | **`14,1%`** | IBA Official [T1 spec] + well pour [T3] |
| Espresso Martini | `220` | IBA: 50ml Stoli + 30ml Kahlúa + 10ml sugar syrup + 1 espresso (18g beans) + 200g ice | `48,9` | **`22,2%`** | IBA Official [T1 spec] + well pour [T3] |
| Caipirinha | `220` | IBA: 60ml Cachaça 51 + 1 lime (~60g) + 16g cane sugar + 200g cracked ice | `34,6` | **`15,7%`** | IBA Official [T1 spec] + Cachaça 51 [T2] |
| Margarita | `220` | IBA: 50ml Lunazul Blanco + 20ml Cointreau + 15ml lime (46g) + salt rim + 200g ice | `56,6` | **`25,7%`** | IBA Official [T1 spec] + Cointreau [T2] |
| Whiskey Sour | `220` | IBA: 45ml Evan Williams + 25ml lemon (80g) + 20ml syrup + 15ml egg white + orange slice + 200g ice | `30,4` | **`13,8%`** | IBA Official [T1 spec] + well pour [T3] |
| Mojito | `220` | IBA: 45ml Flor de Caña 4 + 20ml lime (60g) + 10g mint + 10g sugar + 90ml soda + 250g ice | `31,3` | **`14,2%`** | IBA Official [T1 spec] + well pour [T3] |
| Negroni | `220` | IBA: 30ml Greenall's + 30ml Campari (1L) + 30ml Mancino Rosso + orange slice + 150g ice | `60,6` | **`27,6%`** | IBA Official [T1 spec] + well pour [T3] |
| Aperol Spritz | `250` | IBA Spritz: 90ml Botter Spumante + 60ml Aperol (1L) + 30ml soda + orange slice + 200g ice | `110,9` | **`44,4%`** | IBA Official [T1 spec] + Botter proxy [T3] |

### 3.3. Mocktail

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Soft Signal | `180` | 45g mango + 45ml pineapple (0.08kg) + 15ml lime (46g) + 15ml Monin vanilla + 5g mint + 40ml soda + 200g ice | `12,8` | **`7,1%`** | Menu p2 + craft mocktail ratio [T2/T3] |
| Rhythm Chaos | `180` | 5g dried hibiscus + 20ml lemongrass syrup + 15ml Monin sakura syrup + 15ml lime (46g) + 60ml soda + 200g ice | `8,8` | **`4,9%`** | Menu p2 + craft mocktail ratio [T2/T3] |
| Naughty Melody | `180` | 45g lychee (canned) + 60g kumquat (20ml juice) + 15ml lime (46g) + 20ml egg white + 2g thyme + 200g ice | `8,1` | **`4,5%`** | Menu p2 + craft mocktail ratio [T2/T3] |

### 3.4. Straight Pour

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Stoli Premium | `170` | 45ml standard single pour + ice | `22,1` | **`13,0%`** | 06 SKU price + 45ml std [T2] |
| Reyka | `190` | 45ml standard single pour + ice | `67,1` | **`35,3%`** | 06 SKU price + 45ml std [T2] |
| Lunazul Blanco | `220` | 45ml standard single pour + ice | `36,2` | **`16,5%`** | 06 SKU price + 45ml std [T2] |
| Patrón Reposado | `365` | 45ml standard single pour + ice | `117,2` | **`32,1%`** | 06 SKU price + 45ml std [T2] |
| Greenall's | `170` | 45ml standard single pour + ice | `26,1` | **`15,3%`** | 06 SKU price + 45ml std [T2] |
| Hendrick's | `270` | 45ml standard single pour + ice | `66,1` | **`24,5%`** | 06 SKU price + 45ml std [T2] |
| Another Hendrick's | `270` | 45ml standard single pour + ice | `77,3` | **`28,6%`** | 06 SKU price + 45ml std [T2] |
| Monkey 47 | `300` | 45ml pour + ice (if 30ml: 35.0%) | `157,7` | **`52,6%`** | 06 SKU price + 45ml std [T2] |
| Grant's Triple Wood | `190` | 45ml standard single pour + ice | `24,3` | **`12,8%`** | 06 SKU price + 45ml std [T2] |
| Evan Williams Bourbon | `200` | 45ml standard single pour + ice | `26,3` | **`13,1%`** | 06 SKU price + 45ml std [T2] |
| Monkey Shoulder | `260` | 45ml standard single pour + ice | `61,3` | **`23,6%`** | 06 SKU price + 45ml std [T2] |
| Glenfiddich 12 YO | `300` | 45ml standard single pour + ice | `70,9` | **`23,6%`** | 06 SKU price + 45ml std [T2] |
| The Balvenie 12 YO | `370` | 45ml standard single pour + ice | `119,1` | **`32,2%`** | 06 SKU price + 45ml std [T2] |
| Flor de Caña 4 YO | `170` | 45ml standard single pour + ice | `26,2` | **`15,4%`** | 06 SKU price + 45ml std [T2] |
| Sailor Jerry Spiced | `200` | 45ml standard single pour + ice | `44,7` | **`22,4%`** | 06 SKU price + 45ml std [T2] |
| Flor de Caña 7 YO | `240` | 45ml standard single pour + ice | `43,3` | **`18,0%`** | 06 SKU price + 45ml std [T2] |

### 3.5. Bottle Service

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Stoli Premium (BTL) | `1750` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `375,5` | **`21,5%`** | 06 SKU price + 4 mixers [T2] |
| Reyka (BTL) | `2310` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `1075,5` | **`46,6%`** | 06 SKU price + 4 mixers [T2] |
| Greenall's (BTL) | `1750` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `438,0` | **`25,0%`** | 06 SKU price + 4 mixers [T2] |
| Hendrick's (BTL) | `3700` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `1060,5` | **`28,7%`** | 06 SKU price + 4 mixers [T2] |
| Another Hendrick's (BTL) | `3700` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `1235,5` | **`33,4%`** | 06 SKU price + 4 mixers [T2] |
| Monkey 47 (BTL) | `5350` | 500ml bottle + 4 mixers (33.5k) + 1kg ice | `1785,5` | **`33,4%`** | 06 SKU price + 4 mixers [T2] |
| Flor de Caña 4 YO (BTL) | `1750` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `440,5` | **`25,2%`** | 06 SKU price + 4 mixers [T2] |
| Sailor Jerry Spiced (BTL) | `1950` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `728,0` | **`37,3%`** | 06 SKU price + 4 mixers [T2] |
| Flor de Caña 7 YO (BTL) | `2150` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `705,5` | **`32,8%`** | 06 SKU price + 4 mixers [T2] |
| Grant's Triple Wood (BTL) | `1750` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `410,5` | **`23,5%`** | 06 SKU price + 4 mixers [T2] |
| Evan Williams Bourbon (BTL) | `1850` | 750ml bottle + 4 mixers (33.5k) + 1kg ice | `470,5` | **`25,4%`** | 06 SKU price + 4 mixers [T2] |
| Naked Malt (BTL) | `2640` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `875,5` | **`33,2%`** | 06 SKU price + 4 mixers [T2] |
| Monkey Shoulder (BTL) | `2860` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `985,5` | **`34,5%`** | 06 SKU price + 4 mixers [T2] |
| Glenfiddich 12 YO (BTL) | `3960` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `1135,5` | **`28,7%`** | 06 SKU price + 4 mixers [T2] |
| The Balvenie 12 YO (BTL) | `5550` | 700ml bottle + 4 mixers (33.5k) + 1kg ice | `1885,5` | **`34,0%`** | 06 SKU price + 4 mixers [T2] |
| Lunazul Blanco (BTL) | `2150` | 750ml bottle + 4 mixers (33.5k) + 1kg ice | `635,5` | **`29,6%`** | 06 SKU price + 4 mixers [T2] |
| Patrón Reposado (BTL) | `5940` | 750ml bottle + 4 mixers (33.5k) + 1kg ice | `1985,5` | **`33,4%`** | 06 SKU price + 4 mixers [T2] |

### 3.6. Wine & Bubbles (GLS)

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Torre Oria Sauv Blanc (GLS) | `170` | 150ml glass (5 glasses / 750ml bottle) | `74,5` | **`43,8%`** | 06 SKU price + 150ml std [T2] |
| Torre Oria Cab Sauv (GLS) | `170` | 150ml glass (5 glasses / 750ml bottle) | `74,5` | **`43,8%`** | 06 SKU price + 150ml std [T2] |
| Veuve Guillot Brut (GLS) | `170` | 150ml glass (5 glasses / 750ml bottle) | `125,0` | **`73,5%`** | 06 SKU price + 150ml std [T2] |

### 3.7. Wine & Bubbles (BTL)

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Torre Oria Sauv Blanc (BTL) | `1010` | 1 bottle (750ml) | `372,5` | **`36,9%`** | 06 SKU price [T2] |
| De Bortoli Chardonnay (BTL) | `1500` | 1 bottle (750ml) | `425,0` | **`28,3%`** | 06 SKU price [T2] |
| Gunderloch Fritz Riesling (BTL) | `2010` | 1 bottle (750ml) | `600,0` | **`29,9%`** | 06 SKU price [T2] |
| Torre Oria Cab Sauv (BTL) | `1010` | 1 bottle (750ml) | `372,5` | **`36,9%`** | 06 SKU price [T2] |
| Casillero del Diablo Merlot (BTL) | `1670` | 1 bottle (750ml) | `462,0` | **`27,7%`** | 06 SKU price [T2] |
| L de Laroche Pinot Noir (BTL) | `1750` | 1 bottle (750ml) | `610,0` | **`34,9%`** | 06 SKU price [T2] |
| Veuve Guillot Brut (BTL) | `1010` | 1 bottle (750ml) | `625,0` | **`61,9%`** | 06 SKU price [T2] |
| Botter Spumante Brut (BTL) | `1140` | 1 bottle (750ml) | `575,0` | **`50,4%`** | 06 SKU price [T2] |
| Les Jamelles Limoux (BTL) | `2520` | 1 bottle (750ml) | `890,0` | **`35,3%`** | 06 SKU price [T2] |
| Villa Conchi Brut Rosé (BTL) | `2400` | 1 bottle (750ml) | `970,0` | **`40,4%`** | 06 SKU price [T2] |

### 3.8. RTD & Beer

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Still Water (Lavie 500ml) | `40` | 1 bottle Lavie 500ml | `3,7` | **`9,3%`** | LaVie wholesale [T2] |
| Coke / Sprite / Tonic / Ginger Ale | `50` | 1 can 320ml (avg Coke/Sprite/Schweppes; Fever-Tree ~46k!) | `7,9` | **`15,8%`** | B2B carton avg [T2] |
| Singha Soda / Red Bull | `70` | 1 bottle/can (avg Singha 325ml & Red Bull 250ml) | `8,8` | **`12,6%`** | Kamereo / wholesale [T2] |
| Saigon Special Beer | `80` | 1 can 330ml Saigon Special | `14,4` | **`18,0%`** | Wholesale carton [T2] |

### 3.9. Junbucha

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Junbucha: Salted Apricots | `120` | 1 bottle 330ml Necta proxy (avg box-6 72k & retail 85k) | `78,5` | **`65,4%`** | necta.vn / shopee [T2] |
| Junbucha: Kumquat Jasmine | `120` | 1 bottle 330ml Necta proxy (avg box-6 72k & retail 85k) | `78,5` | **`65,4%`** | necta.vn / shopee [T2] |
| Junbucha: Lychee Osmanthus | `120` | 1 bottle 330ml Necta proxy (avg box-6 72k & retail 85k) | `78,5` | **`65,4%`** | necta.vn / shopee [T2] |

### 3.10. Food (Apero Pasta)

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Bolognese | `195` | Frozen pasta proxy: Pizza 4P's Shopee Mall Bolognese (365g = 143.100 đ) + hâm nóng | `143,1` | **`73,4%`** | Pizza 4P's frozen retail [T2] |
| Spicy Vodka | `205` | Frozen pasta proxy: Pizza 4P's Shopee Mall Bolognese (365g = 143.100 đ) + hâm nóng | `143,1` | **`69,8%`** | Pizza 4P's frozen retail [T2] |
| Truffle Pici | `205` | Frozen pasta proxy: Pizza 4P's Shopee Mall Bolognese (365g = 143.100 đ) + hâm nóng (lưu ý vị truffle có thể cao hơn) | `143,1` | **`69,8%`** | Pizza 4P's frozen retail [T2] |
| Pici Pesto | `205` | Frozen pasta proxy: Pizza 4P's Shopee Mall Bolognese (365g = 143.100 đ) + hâm nóng | `143,1` | **`69,8%`** | Pizza 4P's frozen retail [T2] |

### 3.11. Food (Apero Pizzetta)

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Bò Kho | `295` | Frozen premium savory proxy: Pizza 4P's trần vị mặn/hải sản (285–315g = 176.040 đ) + nướng lại | `176,0` | **`59,7%`** | Pizza 4P's frozen retail [T2] |
| Margherita | `235` | Frozen Margherita proxy: Pizza 4P's Shopee Mall (267g = 130.680 đ) + nướng lại | `130,7` | **`55,6%`** | Pizza 4P's frozen retail [T2] |
| Spicy Sausage | `260` | Frozen Salami/Sausage proxy: Pizza 4P's Shopee Mall (285g = 142.020 đ) + nướng lại | `142,0` | **`54,6%`** | Pizza 4P's frozen retail [T2] |

### 3.12. Bar Bites & Fresh

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Pop Chicken | `95` | 180g C.P. frozen popcorn chicken + 20ml frying oil + dipping sauce (3k) | `19,8` | **`20,8%`** | Bar portion 150-220g + C.P. [T2] |
| Sausage Bites | `95` | 180g cocktail smoked sausage (67.5k/500g) + 15ml oil + dipping sauce (3k) | `29,1` | **`30,6%`** | Bar portion 180g + C.P./Đức Việt [T2] |
| Gyoza | `95` | 150g (5-6 pcs) Ajinomoto gyoza (199.5k/760g Kamereo) + soy-vinegar dip (2k) | `41,4` | **`43,6%`** | Bar portion 120-180g + Kamereo [T2] |
| Potato Fries | `95` | 250g frozen fries (avg Farm Best 59k & McCain 89k/kg) + 25ml oil + ketchup/mayo (2.5k) | `24,0` | **`25,3%`** | Bar sharing 250g + Kamereo [T2] |
| Edamame | `95` | 180g frozen in-pod edamame (95k/kg Kamereo) + 3g sea salt | `17,1` | **`18,0%`** | Bar portion 150-200g + Kamereo [T2] |
| Nachos with corn dip | `185` | 180g tortilla chips + 120g canned sweet corn + 80g cheese sauce + 40g mozzarella | `48,5` | **`26,2%`** | Sharing nachos + VN B2B [T2] |
| Baked Camembert & Cracker | `250` | 125g Camembert wheel (Président/Paysan Breton B2B 95k) + 60g Ritz cracker + 10ml honey + 2g herb | `111,7` | **`44,7%`** | 125g pub wheel + VN cheese price [T2] |
| Mixed Fruit Platter | `185` | 600g raw tropical fruit mix (~40k/kg proxy -> ~480g edible) | `24,0` | **`13,0%`** | Sharing plate proxy [T2/T3] |

### 3.13. Bakery

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Chocolate Cookie | `50` | 1 cafe cookie B2B (12-20k; NY thick cookie 25-40k) | `16,0` | **`32,0%`** | TP.HCM B2B bakery [T2] |
| Miso Cookie | `50` | 1 specialty artisan miso cookie B2B proxy | `20,0` | **`40,0%`** | TP.HCM B2B bakery [T2/T3] |
| Croissant | `65` | 1 plain butter croissant cafe-size B2B (18-28k) | `23,0` | **`35,4%`** | TP.HCM B2B bakery [T2] |
| Mushroom Pie | `120` | 1 cafe savory pie (proxy ~1/4 large pie 160k) | `40,0` | **`33,3%`** | TP.HCM B2B bakery [T3] |

### 3.14. Juice

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Orange Juice (fresh) | `65` | 0.50kg orange (32.5k/kg -> ~210ml) + 10g sugar + 100g ice | `16,6` | **`25,6%`** | VN cafe yield spec [T2] |
| Apple Juice (fresh) | `65` | 0.65kg apple (47.5k/kg -> ~210ml; if Ceres box: 14.9k!) + 100g ice | `31,0` | **`47,7%`** | VN cafe yield spec [T2] |
| Cranberry Juice (boxed) | `65` | 220ml Ocean Spray Cranberry (102.5k/L) + 100g ice | `22,7` | **`34,9%`** | Ocean Spray VN [T2] |
| Pineapple Juice (fresh) | `65` | 0.375kg pineapple (14.5k/kg -> ~210ml) + 10g sugar + 100g ice | `5,8` | **`8,9%`** | Kamereo 10kg sack [T2] |
| Lemonade (fresh) | `65` | 0.10kg lime/lemon (25k/kg -> ~35ml) + 20g sugar + water + 150g ice | `3,1` | **`4,8%`** | VN cafe yield spec [T2] |

### 3.15. Coffee & Tea

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Espresso | `55` | 19g blend coffee (195k/kg) | `3,7` | **`6,7%`** | Double shot std [T2] |
| Espresso Tonic | `85` | 19g coffee + 140ml Schweppes Tonic + 150g ice + orange peel | `7,5` | **`8,8%`** | Cafe spec + B2B [T2] |
| Long Black | `55` | 19g coffee + hot water / 150g ice | `3,9` | **`7,1%`** | Double shot std [T2] |
| Cà Phê Sữa | `65` | 20g coffee + 35g condensed milk (NSPM) + 200g ice | `6,0` | **`9,2%`** | VN cafe phin spec [T2] |
| Bạc Xỉu | `70` | 15g coffee + 45g condensed milk + 45ml fresh milk + 200g ice | `7,4` | **`10,5%`** | VN cafe spec [T2] |
| Latte | `75` | 19g coffee + 220ml fresh milk (Dalatmilk proxy) | `12,8` | **`17,0%`** | Standard cafe latte [T2] |
| Mocha | `85` | 19g coffee + 25g cocoa + 165ml fresh milk | `14,0` | **`16,5%`** | Standard cafe mocha [T2] |
| Chocolate | `75` | 22.5g cocoa + 190ml fresh milk | `11,0` | **`14,6%`** | Standard hot choc [T2] |
| Coconut Coffee | `85` | 19g coffee + 25ml Chaokoh coconut cream + 25g cond. milk + 35ml milk + 200g ice | `8,0` | **`9,4%`** | VN cafe spec [T2] |
| Coconut Chocolate | `85` | 22g cocoa + 30ml coconut cream + 25g cond. milk + 120ml milk + 200g ice | `11,1` | **`13,1%`** | VN cafe spec [T2] |
| Salted Coffee | `85` | 20g coffee + 30g cond. milk + 20ml milk + 28ml Rich's dairy cream foam + 1g salt + 200g ice | `10,2` | **`12,0%`** | VN cafe spec [T2] |
| Earl Grey / Jasmine (HOT) | `85` | 1 tea bag (Dilmah/Twinings proxy) + hot water | `2,0` | **`2,4%`** | VN B2B tea bag [T2] |

### 3.16. Add-on

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| + Meiji Milk | `25` | 180ml Meiji 3.9% pasteurized milk (Kamereo 49.75k/946ml) | `9,5` | **`37,9%`** | Kamereo B2B [T2] |
| + Chocolate / Caramel Syrup | `15` | 20ml Monin syrup (202.5k/700ml) | `5,8` | **`38,6%`** | Monin B2B [T2] |
| + Flavour Syrup | `25` | 20ml Monin syrup (202.5k/700ml) | `5,8` | **`23,1%`** | Monin B2B [T2] |

---

## 4. Top 10 Món Có COGS % Cao Nhất (`v1.2`)

| Hạng | Món | Danh mục | Giá bán | Giá vốn | COGS % | Vấn đề chính |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | `Veuve Guillot Brut (GLS)` | Wine & Bubbles (GLS) | `170k` | `125,0k` | **`73,5%`** | Giá lẻ VN `570–680k/chai`; bán `170k/ly` 150ml -> nghi nhận giá Horeca sâu hoặc mồi đồng giá |
| 2 | `Bolognese` | Food (Apero Pasta) | `195k` | `143,1k` | **`73,4%`** | Tham chiếu 4P's Bolognese đông lạnh `143,10k` *(B2B `-30%`: `100,2k` = `51,4%`; `-40%`: `85,9k` = `44,0%`)* |
| 3 | `Spicy Vodka` | Food (Apero Pasta) | `205k` | `143,1k` | **`69,8%`** | Tham chiếu 4P's Bolognese đông lạnh `143,10k` *(B2B `-30%`: `48,9%`)* |
| 4 | `Truffle Pici` | Food (Apero Pasta) | `205k` | `143,1k` | **`69,8%`** | Tham chiếu 4P's `143,10k` — vị truffle thực tế có thể đắt hơn |
| 5 | `Pici Pesto` | Food (Apero Pasta) | `205k` | `143,1k` | **`69,8%`** | Tham chiếu 4P's `143,10k` *(B2B `-30%`: `48,9%`)* |
| 6 | `Junbucha: Salted Apricots` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Hộp 6 `Necta` `72–85k/chai 330ml`; cần kiểm tra giá sỉ Horeca hoặc dùng chai `750ml` |
| 7 | `Junbucha: Kumquat Jasmine` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Tương tự trên |
| 8 | `Junbucha: Lychee Osmanthus` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Cần xác nhận SKU vị `Lychee Osmanthus` có phải của Necta không |
| 9 | `Veuve Guillot Brut (BTL)` | Wine & Bubbles (BTL) | `1010k` | `625,0k` | **`61,9%`** | Bán `1.010k` trong khi lẻ VN đã `570–680k` |
| 10 | `Bò Kho` | Food (Apero Pizzetta) | `295k` | `176,0k` | **`59,7%`** | Tham chiếu trần Pizza 4P's đông lạnh `176,04k` *(B2B `-30%`: `123,2k` = `41,8%`)* |

---

## 5. Ma Trận Tỷ Trọng Doanh Thu (`[T3: Assumption]` — 15 Danh Mục, Tổng = `100%`)

| Danh mục | COGS TB *(v1.2)* | A. Cafe-Heavy | B. Balanced Hybrid | C. Night Bar-Heavy | D. Food & Apero-Strong |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Signature Cocktail | `29,3%` | `10%` | `12%` | `14%` | `9%` |
| Classic Cocktail | `22,2%` | `10%` | `13%` | `15%` | `9%` |
| Mocktail | `5,5%` | `3%` | `3%` | `2%` | `2%` |
| Straight Pour | `23,7%` | `4%` | `7%` | `10%` | `5%` |
| Bottle Service | `30,9%` | `6%` | `12%` | `21%` | `8%` |
| Wine & Bubbles (GLS) | `53,7%` | `3%` | `4%` | `5%` | `5%` |
| Wine & Bubbles (BTL) | `38,3%` | `3%` | `4%` | `6%` | `7%` |
| RTD & Beer | `13,9%` | `4%` | `4%` | `4%` | `3%` |
| Junbucha | `65,4%` | `2%` | `2%` | `1%` | `1%` |
| Food (Apero Pasta) | `70,7%` | `5%` | `6%` | `3%` | `12%` |
| Food (Apero Pizzetta) | `56,6%` | `4%` | `4%` | `3%` | `8%` |
| Bar Bites & Fresh | `27,8%` | `7%` | `8%` | `6%` | `12%` |
| Bakery | `35,2%` | `8%` | `4%` | `2%` | `4%` |
| Juice | `24,4%` | `6%` | `3%` | `2%` | `3%` |
| Coffee & Tea | `10,6%` | `25%` | `14%` | `6%` | `12%` |
| **Tổng tỷ trọng** | — | **`100%`** | **`100%`** | **`100%`** | **`100%`** |

## 6. Kết Quả Blended COGS % & Ngưỡng Doanh Thu Cập Nhật Cho CUR8 (`v1.2`)

*(Định phí từ [`05-breakeven-and-labor-analysis.md`](./05-breakeven-and-labor-analysis.md): tiền mặt **`227,96 tr/tháng`**, EBIT gồm khấu hao `2 tỷ / 36 th` **`283,52 tr/tháng`**, Loaded Labor **`126,86 tr`** với Barista FT `6 tr`, mở **`26 ngày/tháng`**.)*

| Kịch bản | **COGS % `v1.2`** *(web VN + 4P's lẻ)* | Nếu Horeca `-15%` rượu & B2B `-30%` Apero | Hòa vốn tiền mặt *(EBITDA=0)* | **Hòa vốn EBIT** *(36 th, `v1.2`)* | Hòa vốn EBIT *(B2B)* | DT/ngày *(Base)* | Prime Cost @ BE *(Base)* | Payback `24 th` | EBIT `10%` | EBIT `15%` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| A. Cafe-Heavy *(ban ngày gánh)* | **`27,4%`** | `24,1%` | `314,1 tr` | **`390,6 tr`** | `373,6 tr` | `15,02 tr` | `59,9%` | `428,9 tr` | `453,0 tr` | `492,4 tr` |
| B. Balanced Hybrid *(cân bằng ngày–đêm)* | **`29,8%`** | `25,6%` | `324,9 tr` | **`404,1 tr`** | `381,2 tr` | `15,54 tr` | `61,2%` | `443,7 tr` | `471,2 tr` | `514,0 tr` |
| C. Night Bar-Heavy *(Sound Lab T6–T7 gánh)* | **`29,9%`** | `25,7%` | `325,3 tr` | **`404,5 tr`** | `381,4 tr` | `15,56 tr` | `61,3%` | `444,2 tr` | `471,9 tr` | `514,7 tr` |
| D. Food & Apero-Strong *(tối ăn + uống)* | **`34,6%`** | `28,7%` | `348,6 tr` | **`433,5 tr`** | `397,6 tr` | `16,67 tr` | `63,9%` | `476,0 tr` | `511,8 tr` | `562,5 tr` |

### Đối chiếu qua 3 phiên bản (`v1.0` → `v1.1` → `v1.2`, kịch bản `B. Balanced Hybrid`)
- `v1.0` *(Pizzetta + Pasta tự nấu)*: COGS `25,7%` → BE EBIT `381,4 tr`
- `v1.1` *(Pizzetta đông lạnh 4P's, `LEAVE ME ALONE` active)*: COGS `27,0%` → BE EBIT `388,3 tr`
- **`v1.2` *(cả Pizzetta & Pasta đông lạnh 4P's lẻ)*:** COGS **`29,8%`** → BE EBIT **`404,1 tr`** (`15,54 tr/ngày`)
- **`v1.2` *(nếu Horeca `-15%` rượu + B2B `-30%` Apero)*:** COGS **`25,6%`** → BE EBIT **`381,2 tr`** (`14,66 tr/ngày`)
- **Nếu thêm giảm giá bình quân `10%`** *(Happy Hour / Game Hour mua 2 tặng 1)*: Base **`33,2%`** (BE EBIT **`424,1 tr`**) · B2B **`28,5%`** (BE EBIT **`396,4 tr`**).

### Lưu ý chiến lược từ mô hình `v1.2`
- **Mảng `APERO` đông lạnh (`57%–71%` giá lẻ / `40%–50%` ước B2B)** bản chất là **món giữ khách (*traffic/dwell-time retainer*: *"so you never, really, have to leave"*)**, **không phải món gánh biên lãi** — tiền lời thật đến từ **cocktail (`5–29%`), straight pour (`20–24%`), cafe sáng (`10,6%`) và bia/soft drink (`14%`)**. Nếu kịch bản **D (`Food & Apero-Strong`)** chiếm ưu thế mà không có chiết khấu B2B tốt, COGS toàn quán vọt lên **`34,6%`** (BE EBIT **`433,5 tr`**)!

## 7. 5 Câu Hỏi Field Check Quan Trọng Nhất Để Khóa Số Thật
1. **Giá nhập B2B chính xác từ Apero** cho 3 món `Pizzetta` & 4 món `Pasta` đông lạnh (đặc biệt `Truffle Pici`).
2. **Định lượng rót thực tế:** Straight pour `30ml` / `45ml` / `50ml`? Wine `GLS` `120ml` / `150ml`? `Tonic` là `Schweppes` hay `Fever-Tree`?
3. **Cà phê & sữa sáng:** Hạt rang `195k/kg` hay specialty `350–450k/kg`? Sữa mặc định là `Dalatmilk` hay `Meiji`?
4. **Hóa đơn `Happy Hour` / `Game Hour` & `POS mix`:** Tỷ trọng thật giữa 15 danh mục + % giảm giá bình quân trên Net Sales.
5. **Giá Horeca thực tế:** Chiết khấu NPP rượu/vang (`Veuve Guillot`, `Botter`, `Monkey 47`, `Reyka`) và `Junbucha Necta`.
