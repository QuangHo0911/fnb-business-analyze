# Mô Hình Recipe & COGS Bottom-Up Toàn Bộ Menu + Tỷ Trọng Doanh Thu: CUR8 Saigon

**Ngày tổng hợp:** 28/12/2026  
**Dữ liệu CSV chuẩn hóa:** [`data/cur8-recipe-cogs.csv`](./data/cur8-recipe-cogs.csv) (**107 dòng** bao phủ toàn bộ 102 dòng trong [`data/cur8-menu-items.csv`](./data/cur8-menu-items.csv) — gộp trùng `Refreshing` trang 2 & 7, tách riêng `5` vị `Juice`, `3` vị `Junbucha`, và tách riêng `Hendrick's` / `Another Hendrick's`).

> **Cam kết chống chế số (Zero Fudging):**
> - **100% định lượng công thức** lấy từ nguồn công bố thực tế: **IBA Official Cocktails** (`iba-world.com` cho 8 món Classic), định lượng **cà phê quán VN** (`18–20g` espresso/phin, `35g` sữa đặc, `220ml` sữa latte...), định lượng **món Ý** (`95g` pasta khô / `130g` pici tươi, `120g` bột pizza `20cm`), định lượng **bar bites chuẩn** (`125g` camembert, `150g` gyoza 5–6 miếng, `180g` popcorn chicken/edamame/sausage, `250g` fries) và **tỷ lệ thu hồi nước ép** (`0,5kg` cam, `0,65kg` táo, `0,375kg` dứa).
> - **100% đơn giá nguyên liệu** lấy điểm giữa của giá thực tế trên web VN (rượu/vang từ bảng giá lẻ [`06-ingredient-inventory-and-market-prices.md`](./06-ingredient-inventory-and-market-prices.md); thực phẩm/cafe từ Kamereo, Nguyên Hà Food, đại lý B2B TP.HCM). **Không** chiết khấu ẩn để kéo COGS khớp lý thuyết `25%`. Mức **sỉ Horeca `-15%` riêng phần rượu/vang** và **stress test** (`+2 pp` hao hụt/bao bì, `+15 pp` markup bán thành phẩm Apero, `-10%` khuyến mãi) được tách riêng thành cột độc lập.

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
| Thảo mộc / Trái cây / Ép | Chanh, tắc, cam, táo, dứa, vải lon, `Ocean Spray`, `Ceres`, `Lapsang`, `Hibiscus`, lòng trắng trứng thanh trùng | Chanh **`25k/kg`**, cam **`32,5k/kg`**, táo **`47,5k/kg`**, dứa **`14,5k/kg`**, xoài cắt **`95k/kg`**, vải `565g` **`43,5k`**, `Ocean Spray` **`102,5k/L`**, `Ceres` **`67,5k/L`**, `Lapsang` **`500k/kg`**, `Hibiscus` **`135k/kg`**, lòng trắng **`57,5k/kg`** | `kamereo.vn`, `atlasfinefood.com`, `lsplace.com.vn`, `amazingon.vn` |
| Bếp Ý (`APERO`) | `Penne`, bột `Tipo 00`, `Passata Divella`, bò xay, bò nạm, `Mozzarella`, `Parmesan`, `EVOO`, `Truffle paste/oil`, `Pesto`, xúc xích Ý, nấm | `Penne` **`80k/kg`**, `Tipo 00` **`65k/kg`**, `Passata 680g` **`50k`**, bò xay **`200k/kg`**, bò nạm **`220k/kg`**, `Mozzarella` **`175k/kg`**, `Parmesan` **`465k/kg`**, `EVOO` **`275k/L`**, `Truffle paste 180g` **`350k`**, `Truffle oil 250ml` **`265k`**, `Pesto 195g` **`95k`**, xúc xích Ý **`185k/kg`**, nấm **`82,5k/kg`** | `kamereo.vn`, `nguyenhafood.vn`, `mrcaomart.vn` |
| Bar Bites | `C.P. Popcorn`, xúc xích cocktail, `Gyoza Ajinomoto`, khoai tây, `Edamame`, `Tortilla`, `Bắp lon`, `Sốt phô mai`, `Camembert 125g`, `Ritz` | `Popcorn` **`80k/kg`**, XX cocktail **`135k/kg`**, `Gyoza 760g` **`199,5k`**, fries **`74k/kg`** (TB Farm Best/McCain), `Edamame` **`95k/kg`**, `Tortilla 450g` **`65k`**, bắp **`25k/400g`**, sốt phô mai **`100k/kg`**, `Camembert 125g` **`95k`** sỉ (`104–140k` lẻ), `Ritz 118g` **`29k`** | `kamereo.vn`, `nguyenhafood.vn`, `mrcaomart.vn`, `websosanh.vn` |
| Bakery B2B TP.HCM | `Cookie`, `Miso Cookie`, `Croissant`, `Mushroom Pie` | `Cookie` **`16k`** *(NY cookie `25–40k`)*, `Miso Cookie` **`20k`**, `Croissant` **`23k`**, `Mushroom Pie` **`40k`** *(ước ~1/4 bánh pie lớn `160k`)* | `emberfoods.vn`, `teabreaksg247.com` |

*Nguồn định lượng công thức:* `iba-world.com` (8 Classic), `mrrocoffee.vn` / `congthucphache.com` / `nhivinbar.vn` / `coffeestyle.info` (cà phê), `cafehailee.com` / `studocu.vn` / `cookidoo.international` (pasta & pizzetta), chuẩn khẩu phần bar (`125g/250g` Camembert, `5–6 pcs` Gyoza...). Riêng 4 món Signature & 3 Mocktail lấy đúng danh sách thành phần trên `menu-page-01/02.png` ghép tỷ lệ pha chế tiêu chuẩn quán cocktail.

---

## 2. Tổng Hợp COGS % Trung Bình Theo 16 Danh Mục (Chỉ Món `Active`)

| Danh mục | Số món | COGS TB *(giá web VN)* | Min – Max % | Nếu sỉ Horeca `-15%` rượu/vang |
| :--- | :---: | :---: | :---: | :---: |
| **Signature Cocktail** | `3` | **`31,8%`** | `26,5% – 39,4%` | `27,3%` |
| **Classic Cocktail** | `8` | **`22,2%`** | `13,8% – 44,4%` | `19,1%` |
| **Mocktail** | `3` | **`5,5%`** | `4,5% – 7,1%` | `5,5%` |
| **Straight Pour** | `16` | **`23,7%`** | `12,8% – 52,6%` | `20,1%` |
| **Bottle Service** | `17` | **`30,9%`** | `21,5% – 46,6%` | `26,5%` |
| **Wine & Bubbles (GLS)** | `3` | **`53,7%`** | `43,8% – 73,5%` | `45,7%` |
| **Wine & Bubbles (BTL)** | `10` | **`38,3%`** | `27,7% – 61,9%` | `32,5%` |
| **RTD & Beer** | `4` | **`13,9%`** | `9,3% – 18,0%` | `13,3%` |
| **Junbucha** | `3` | **`65,4%`** | `65,4% – 65,4%` | `65,4%` |
| **Food (Apero Pasta)** | `4` | **`23,1%`** | `16,3% – 28,6%` | `22,9%` |
| **Food (Apero Pizzetta)** | `3` | **`16,1%`** | `13,3% – 18,6%` | `16,0%` |
| **Bar Bites & Fresh** | `8` | **`27,8%`** | `13,0% – 44,7%` | `27,8%` |
| **Bakery** | `4` | **`35,2%`** | `32,0% – 40,0%` | `35,2%` |
| **Juice** | `5` | **`24,4%`** | `4,8% – 47,7%` | `24,4%` |
| **Coffee & Tea** | `12` | **`10,6%`** | `2,4% – 17,0%` | `10,6%` |
| **Add-on** | `3` | **`33,2%`** | `23,2% – 38,6%` | `33,2%` |

*Ghi chú `LEAVE ME ALONE` (bị gạch ngang trên menu):* giá bán `230k`, giá vốn ước `50,1k` (**`21,8%`**) — **đã loại** khỏi trung bình Signature Cocktail.

---

## 3. Bảng Recipe & COGS Chi Tiết Toàn Bộ 107 Dòng Menu

### 3.1. Signature Cocktail

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| HONEY, I'M OFFLINE | `250` | 45ml Monkey Shoulder + 15ml ginger-honey shrub + 15ml cinn. blood orange syrup + 20ml lime (60g) + 2ml Lemon Bitter + dried chilli + 250g ice | `73,6` | **`29,4%`** | Menu p1 + bar ratio [T2/T3] |
| LEAVE ME ALONE *(gạch ngang)* | `230` | 45ml Lunazul (2g Lapsang) + 20ml mandarin-jasmine cordial + 20ml apple juice + 20ml salted kumquat foam + 2ml Cherry Bitter + 15ml lime + ice | `50,1` | **`21,8%`** | Menu p1 (gạch ngang) + bar ratio [T2/T3] |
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
| Bolognese | `195` | 95g dry pasta + 90g minced beef + 120g passata + 15g paste + 70g mirepoix + 15ml EVOO + 15g parm | `49,9` | **`25,6%`** | Italian 1-serving spec + Kamereo/Nguyên Hà [T2] |
| Spicy Vodka | `205` | 95g penne + 30g tomato paste + 30ml vodka (Stoli) + 60ml heavy cream + 25g shallot/garlic + 2.5g chili + 15g parm + 10ml EVOO | `45,1` | **`22,0%`** | Spicy Vodka Penne spec + B2B VN [T2] |
| Truffle Pici | `205` | 130g fresh pici (80g flour 00 + egg/water) + 60ml heavy cream + 15g truffle paste + 5ml truffle oil + 15g parm | `58,7` | **`28,6%`** | Fresh pici + truffle paste (Sabatino proxy) [T2] |
| Pici Pesto | `205` | 130g fresh pici (80g flour 00 + 0.5 egg) + 35g basil pesto + 15g parm + 10ml EVOO | `33,5` | **`16,3%`** | Fresh pici + jarred pesto proxy [T2] |

### 3.11. Food (Apero Pizzetta)

| Món | Giá bán *(k)* | Recipe / Định lượng | Giá vốn *(k)* | COGS % | Ghi chú |
| :--- | :---: | :--- | :---: | :---: | :--- |
| Bò Kho | `295` | 120g flour 00 dough + 100g beef brisket/shank + 40g mushroom + 50g passata/spices + 60g mozzarella + 5ml EVOO | `48,9` | **`16,6%`** | Pizzetta 20cm spec + VN beef/cheese [T2] |
| Margherita | `235` | 120g flour 00 dough + 60g passata + 90g mozzarella + 5g basil + 10ml EVOO | `31,2` | **`13,3%`** | Margherita 20cm spec + B2B VN [T2] |
| Spicy Sausage | `260` | 120g flour 00 dough + 60g passata + 15ml vodka + 70g Italian sausage + 80g mozzarella + 3g chili + 3g basil + 5ml EVOO | `48,3` | **`18,6%`** | Pizzetta 20cm spec + Nguyên Hà/Kamereo [T2] |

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

## 4. Top 8 Món Active Có COGS % Cao Nhất (Cần Soi Trong Menu Engineering)

| Hạng | Món | Danh mục | Giá bán | Giá vốn | COGS % | Vấn đề chính |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | `Veuve Guillot Brut (GLS)` | Wine & Bubbles (GLS) | `170k` | `125,0k` | **`73,5%`** | Giá lẻ VN `570–680k/chai`; bán `170k/ly` 150ml -> nghi nhận giá Horeca sâu hoặc mồi đồng giá |
| 2 | `Junbucha: Salted Apricots` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Hộp 6 `Necta` `72–85k/chai 330ml`; cần kiểm tra giá sỉ Horeca hoặc dùng chai `750ml` |
| 3 | `Junbucha: Kumquat Jasmine` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Tương tự trên |
| 4 | `Junbucha: Lychee Osmanthus` | Junbucha | `120k` | `78,5k` | **`65,4%`** | Cần xác nhận SKU vị `Lychee Osmanthus` có phải của Necta không |
| 5 | `Veuve Guillot Brut (BTL)` | Wine & Bubbles (BTL) | `1010k` | `625,0k` | **`61,9%`** | Bán `1.010k` trong khi lẻ VN đã `570–680k` (biên rất mỏng so với vang trắng/đỏ `28–37%`) |
| 6 | `Monkey 47` | Straight Pour | `300k` | `157,7k` | **`52,6%`** | Chai **`500ml`** (`1,5–2,0 tr`); nếu rót `30ml` thay vì `45ml` -> COGS hạ về **`35,0%`** |
| 7 | `Botter Spumante Brut (BTL)` | Wine & Bubbles (BTL) | `1140k` | `575,0k` | **`50,4%`** | Bán `1.140k` trên nền giá lẻ VN `550–600k` |
| 8 | `Apple Juice (fresh)` | Juice | `65k` | `31,0k` | **`47,7%`** | Ép tươi cần `~0,65kg` táo/ly; nếu dùng hộp `Ceres` `220ml` -> COGS tụt về **`22,9%`** |

---

## 5. Ma Trận Tỷ Trọng Doanh Thu (`[T3: Assumption]` — 15 Danh Mục, Tổng = `100%`)

*(Chưa có dữ liệu POS thật của CUR8; dựng 4 kịch bản để khoanh vùng COGS gộp thực tế và cho phép bạn thay số trực tiếp khi có báo cáo bán hàng.)*

| Danh mục | COGS TB *(base)* | A. Cafe-Heavy | B. Balanced Hybrid | C. Night Bar-Heavy | D. Food & Apero-Strong |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Signature Cocktail | `31,8%` | `10%` | `12%` | `14%` | `9%` |
| Classic Cocktail | `22,2%` | `10%` | `13%` | `15%` | `9%` |
| Mocktail | `5,5%` | `3%` | `3%` | `2%` | `2%` |
| Straight Pour | `23,7%` | `4%` | `7%` | `10%` | `5%` |
| Bottle Service | `30,9%` | `6%` | `12%` | `21%` | `8%` |
| Wine & Bubbles (GLS) | `53,7%` | `3%` | `4%` | `5%` | `5%` |
| Wine & Bubbles (BTL) | `38,3%` | `3%` | `4%` | `6%` | `7%` |
| RTD & Beer | `13,9%` | `4%` | `4%` | `4%` | `3%` |
| Junbucha | `65,4%` | `2%` | `2%` | `1%` | `1%` |
| Food (Apero Pasta) | `23,1%` | `5%` | `6%` | `3%` | `12%` |
| Food (Apero Pizzetta) | `16,1%` | `4%` | `4%` | `3%` | `8%` |
| Bar Bites & Fresh | `27,8%` | `7%` | `8%` | `6%` | `12%` |
| Bakery | `35,2%` | `8%` | `4%` | `2%` | `4%` |
| Juice | `24,4%` | `6%` | `3%` | `2%` | `3%` |
| Coffee & Tea | `10,6%` | `25%` | `14%` | `6%` | `12%` |
| **Tổng tỷ trọng** | — | **`100%`** | **`100%`** | **`100%`** | **`100%`** |

## 6. Kết Quả Blended COGS % & Ngưỡng Doanh Thu Cập Nhật Cho CUR8

*(Dùng định phí mới nhất từ [`05-breakeven-and-labor-analysis.md`](./05-breakeven-and-labor-analysis.md): tiền mặt **`227,96 tr/tháng`**, EBIT gồm khấu hao `2 tỷ / 36 th` **`283,52 tr/tháng`**, quỹ lương Loaded **`126,86 tr`** với Barista FT `6 tr`, mở **`26 ngày/tháng`**.)*

| Kịch bản | **COGS % thuần** *(web VN)* | Horeca `-15%` rượu/vang | **Stress** *(+2pp hao hụt/bao bì +15pp Apero)* | Hòa vốn tiền mặt *(EBITDA=0)* | **Hòa vốn EBIT** *(36 th, Base)* | DT/ngày *(EBIT=0)* | Prime Cost @ BE | Payback `24 th` | EBIT `10%` | EBIT `15%` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| A. Cafe-Heavy *(ban ngày gánh)* | **`23,7%`** | `22,0%` | `27,0%` | `298,7 tr` | **`371,4 tr`** | `14,29 tr` | `57,8%` | `407,8 tr` | `427,4 tr` | `462,3 tr` |
| B. Balanced Hybrid *(cân bằng ngày–đêm)* | **`25,7%`** | `23,3%` | `29,2%` | `306,7 tr` | **`381,4 tr`** | `14,67 tr` | `58,9%` | `418,8 tr` | `440,7 tr` | `477,8 tr` |
| C. Night Bar-Heavy *(Sound Lab T6–T7 gánh)* | **`27,6%`** | `24,5%` | `30,5%` | `315,0 tr` | **`391,7 tr`** | `15,07 tr` | `60,0%` | `430,1 tr` | `454,5 tr` | `494,1 tr` |
| D. Food & Apero-Strong *(tối ăn + uống)* | **`25,9%`** | `23,8%` | `30,9%` | `307,5 tr` | **`382,5 tr`** | `14,71 tr` | `59,0%` | `420,0 tr` | `442,2 tr` | `479,5 tr` |

### Kiểm tra nhanh tác động Stress & Khuyến mãi
- **Ở kịch bản `B. Balanced Hybrid` — nếu bị chiết khấu bình quân `10%`** *(do `Happy Hour 17:00` / `Game Hour` mua 2 tặng 1)* mà định lượng nguyên liệu không đổi: `COGS %` vọt từ **`25,7%`** lên **`28,5%`**, kéo **Hòa vốn EBIT** từ **`381,4 tr`** lên **`396,6 tr`** (`15,25 tr/ngày`).
- **Ở kịch bản `D. Food & Apero-Strong` — nếu CUR8 phải nhập bán thành phẩm từ Apero (`+15 pp` COGS đồ ăn) cộng `+2 pp` hao hụt/bao bì:** `COGS %` lên **`30,9%`**, kéo **Hòa vốn EBIT** lên **`410,2 tr/tháng`** (`15,78 tr/ngày`).
- **So sánh với giả định cũ `COGS = 25%` trong file `05`:** Khi tính bottom-up **không chế số** từ công thức thật + giá VN công khai, 4 kịch bản đều rơi vào vùng **`23,7% – 27,6%`** *(chưa cộng markup Apero / hao hụt / khuyến mãi)*. Hai biến số có thể **phá vỡ** vùng `25%` mạnh nhất là **(1) cơ chế giá hợp tác với Apero** và **(2) mức giảm trừ doanh thu từ `Happy Hour` / `Game Hour`**, cộng thêm **cát-xê DJ/Live Band** chưa có trong `156,66 tr` fixed cost.

## 7. Hạn Chế & 5 Câu Hỏi Field Check Quan Trọng Nhất Để Khóa Số Thật
1. **Apero:** CUR8 tự nấu từ nguyên liệu thô (`~16–23%` COGS) hay nhập bán thành phẩm/chia doanh thu (`~35–50%+`)?
2. **Định lượng rót thực tế:** Straight pour `30ml` / `45ml` / `50ml`? Wine `GLS` `120ml` / `150ml`? `Tonic` là `Schweppes` (`~7,4k`) hay `Fever-Tree` (`~46k`)?
3. **Cà phê & sữa sáng:** Hạt rang `195k/kg` hay specialty `350–450k/kg`? Sữa mặc định là `Dalatmilk` hay `Meiji`?
4. **Hóa đơn `Happy Hour` / `Game Hour` & `POS mix`:** Tỷ trọng thật giữa 15 danh mục + % giảm giá bình quân trên Net Sales.
5. **Giá Horeca thực tế:** Mức chiết khấu của NPP rượu/vang (đặc biệt `Veuve Guillot`, `Botter`, `Monkey 47`, `Reyka`) và `Junbucha Necta`.
