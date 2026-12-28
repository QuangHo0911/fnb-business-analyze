# Thực Đơn Đầy Đủ & Phân Tích Định Giá: CUR8 Saigon

**Nguồn chính thức:** [https://www.cur8sgn.com/menu](https://www.cur8sgn.com/menu) (7 trang ảnh PNG gốc tải ngày 25/12/2026)  
**Ảnh gốc lưu tại:** [`case-study/cur8/assets/menu/menu-page-01.png` .. `07.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/)  
**Bảng dữ liệu CSV chuẩn hóa:** [`case-study/cur8/data/cur8-menu-items.csv`](file:///Users/apple/fnb-business-analyze/case-study/cur8/data/cur8-menu-items.csv)

> **Lưu ý giá bán chung trên cả 7 trang menu `[T1: Fact]`:**  
> *"All prices are quoted in ,000 VND. Subject to VAT & service charge."*  
> Toàn bộ giá dưới đây là **giá niêm yết chưa gồm VAT và phí phục vụ (SC)**. Ví dụ nếu áp dụng phổ biến tại bar Quận 1 là `8% VAT + 5% SC` *(tổng ~13,4%)*, một ly cocktail niêm yết `250` thực trả khoảng **283.500 đ** *(chưa kiểm chứng mức VAT/SC thực tế trên hóa đơn — đánh dấu `[T3: Assumption]` cho cột minh họa nếu tính sau thuế)*.

---

## Trang 1: `SOUNDLAB` — Signature Cocktails
*(Ảnh gốc: [`menu-page-01.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-01.png) — nền ảnh có bản vẽ kỹ thuật ampli **McIntosh MC 2300** 300/300W Stereo Power Amplifier và bản vẽ loa).*

| Tên món | Phong vị | Thành phần nguyên văn | Giá (,000 VND) | Ghi chú |
| :--- | :--- | :--- | :---: | :--- |
| **HONEY, I’M OFFLINE** | Bold · Spiced · Warm | Monkey Shoulder Whisky / Ginger Honey shrub / Cinnamon Blood Orange Syrup / Dried Chilli / Lemon Bitter / Lime Juice | **250** | Đang bán |
| ~~**LEAVE ME ALONE**~~ | Smoky · Floral · Citrus | Lapsang souchong-infused Lunazul blanco Tequila / Mandarin Jasmine Cordial / Apple juice / Salted Kumquat Foam / Cherry bitter / Lime Juice | **230** | **Đang bán** *(đính chính 28/12/2026: gạch ngang chỉ là phong cách thiết kế menu, không phải tạm ngưng)* |
| **STONE FREE** | Fruity · Bright · Freshing | Hendrick’s Another Gin / Mancino bianco vermouth / Giffard Apricot Liqueur / Rambutan Juice / Peach Sakura Shurb *(nguyên văn ghi "Shurb")* / Kaffir lime / Lime Juice / Soda Water | **250** | Đang bán |
| **JAZZ AFTER DARK** | Bitter · Nutty · Floral | Campari / coffee-infused Mancino rosso vermouth / Amaretto / Carbonated Coconut Jasmine | **230** | Đang bán |

---

## Trang 2: `CLASSIC COCKTAILS` · `MOCKTAILS` · `REFRESHING` · `STRAIGHT POURS`
*(Ảnh gốc: [`menu-page-02.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-02.png))*

### Classic Cocktails
*Ghi chú menu: "After something else? Ask our crew! We do most classics."*

| Món | Giá (,000 VND) | Món | Giá (,000 VND) |
| :--- | :---: | :--- | :---: |
| Old Fashioned | **220** | Whiskey Sour | **220** |
| Espresso Martini | **220** | Mojito | **220** |
| Caipirinha | **220** | Negroni | **220** |
| Margarita | **220** | Aperol Spritz | **250** |

### Mocktails

| Tên món | Thành phần | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Soft Signal** | mango / pineapple / mint / vanilla / lime *(khác bài Dot Mag 08/2026 ghi "passionfruit")* | **180** |
| **Rhythm Chaos** | hibiscus / lemongrass / sakura | **180** |
| **Naughty Melody** | lychee / kumquat / thyme / lime / egg white | **180** |

### Refreshing *(lặp lại giống Trang 7)*

| Món | Giá (,000 VND) |
| :--- | :---: |
| Still Water | **40** |
| Coke \| Sprite \| Tonic \| Ginger Ale | **50** |
| Singha Soda \| Redbull | **70** |
| Saigon Special Beer | **80** |
| Junbucha — Champagne of Kombucha *(Salted Apricots / Kumquat Jasmine / Lychee Osmanthus)* | **120** |

### Straight Pours *(Rót lẻ theo ly/shot)*

| Dòng rượu | Nhãn rượu | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Vodka** | Stoli Premium | **170** |
| **Vodka** | Reyka | **190** |
| **Tequila** | Lunazul Blanco | **220** |
| **Tequila** | Patron Reposado | **365** |
| **Gin** | Greenall’s | **170** |
| **Gin** | Hendrick’s / Another Hendrick’s | **270** |
| **Gin** | Monkey 47 | **300** |
| **Whisky** | Grant’s Triple Wood | **190** |
| **Whisky** | Evan Williams Bourbon | **200** |
| **Whisky** | Monkey Shoulder | **260** |
| **Whisky** | Glenfiddich 12 YO | **300** |
| **Whisky** | The Balvenie 12 YO | **370** |
| **Rum** | Flor de Caña 4 YO | **170** |
| **Rum** | Sailor Jerry Spiced | **200** |
| **Rum** | Flor de Caña 7 YO | **240** |

---

## Trang 3: `GET BOTTLES` *(4 Mixers Included With Any Bottle)*
*(Ảnh gốc: [`menu-page-03.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-03.png))*

| Dòng rượu | Nhãn rượu | Giá chai (,000 VND) | Ghi chú |
| :--- | :--- | :---: | :--- |
| **Vodka** | Stoli Premium | **1,750** | Kèm 4 mixers |
| **Vodka** | Reyka | **2,310** | Kèm 4 mixers |
| **Gin** | Greenall's | **1,750** | Kèm 4 mixers |
| **Gin** | Hendrick’s / Another Hendrick’s | **3,700** | Kèm 4 mixers |
| **Gin** | Monkey 47 | **5,350** | Kèm 4 mixers |
| **Rum** | Flor de Caña 4 YO | **1,750** | Kèm 4 mixers |
| **Rum** | Sailor Jerry Spiced | **1,950** | Kèm 4 mixers |
| **Rum** | Flor de Caña 7 YO | **2,150** | Kèm 4 mixers |
| **Whisky** | Grant’s Triple Wood | **1,750** | Kèm 4 mixers |
| **Whisky** | Evan Williams Bourbon | **1,850** | Kèm 4 mixers |
| **Whisky** | Naked Malt | **2,640** | *Chỉ có bán chai, không có ở mục Straight Pours* |
| **Whisky** | Monkey Shoulder | **2,860** | Kèm 4 mixers |
| **Whisky** | Glenfiddich 12YO | **3,960** | Kèm 4 mixers |
| **Whisky** | The Balvenie 12YO | **5,550** | Kèm 4 mixers |
| **Tequila** | Lunazul Blanco | **2,150** | Kèm 4 mixers |
| **Tequila** | Patron Reposado | **5,940** | Kèm 4 mixers |

---

## Trang 4: `WINE LIST`
*(Ảnh gốc: [`menu-page-04.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-04.png))*

| Phân loại | Tên chai & xuất xứ | Ly — GLS (,000 VND) | Chai — BTL (,000 VND) |
| :--- | :--- | :---: | :---: |
| **White** | Torre Oria, Sauvignon Blanc No. 02, Valencia, Spain | **170** | **1,010** |
| **White** | De Bortoli, DB Family Selection, Chardonnay, Riverina, Australia | — | **1,500** |
| **White** | Gunderloch, Fritz's, Riesling Fruity, Rheinhessen, Germany | — | **2,010** |
| **Red** | Torre Oria, Cabernet Sauvignon No. 05, Valencia, Spain | **170** | **1,010** |
| **Red** | Casillero del Diablo Reserva, Merlot, Central Valley, Chile | — | **1,670** |
| **Red** | L de Laroche, Pinot Noir, IGP Pays d'Oc, France | — | **1,750** |
| **Bubbles** | Veuve Guillot, Brut, Chardonnay, Bourgogne, France | **170** | **1,010** |
| **Bubbles** | Botter, Spumante Brut, Veneto, Italy | — | **1,140** |
| **Bubbles** | Les Jamelles, Chardonnay, Pinot Noir, Limoux, France | — | **2,520** |
| **Bubbles** | Villa Conchi, Brut Rosé, Trepat, Catalonia, Spain | — | **2,400** |

---

## Trang 5: `CUR8-ED FROM APERO` *(Gắn huy hiệu `MICHELIN 2026`)*
*(Ảnh gốc: [`menu-page-05.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-05.png) — hợp tác với Apero Thảo Điền, nhà hàng Ý thuộc Michelin Selected)*

### Pasta *(cả 4 món đều gắn nhãn `with vegetarian option`)*

| Tên món | Mô tả | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Bolognese** | beef, tomato sauce | **195** |
| **Spicy Vodka** | penne, vodka sauce | **205** |
| **Truffle Pici** | handmade pici, cream truffle sauce | **205** |
| **Pici Pesto** | handmade pici, pasta sauce | **205** |

### Pizzetta

| Tên món | Mô tả | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Bò Kho** | beef stew, mushroom | **295** |
| **Margherita** | tomato, basil, mozzarella | **235** |
| **Spicy Sausage** | tomato, vodka, basil, sausages, chilli | **260** |

---

## Trang 6: `BAR BITES` & `FRESH`
*(Ảnh gốc: [`menu-page-06.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-06.png))*

| Phân loại | Tên món | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Bar Bites** | Pop Chicken | **95** |
| **Bar Bites** | Sausage Bites | **95** |
| **Bar Bites** | Gyoza | **95** |
| **Bar Bites** | Potato Fries | **95** |
| **Bar Bites** | Edamame | **95** |
| **Bar Bites** | Nachos with corn dip | **185** |
| **Bar Bites** | Baked Camembert & Cracker | **250** |
| **Fresh** | Mixed Fruit Platter | **185** |

---

## Trang 7: `SWEET & SAVOURY` · `JUICES` · `SOFT DRINKS` · `COFFEE & TEA` · `ALWAYS EXTRA`
*(Ảnh gốc: [`menu-page-07.png`](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/menu/menu-page-07.png))*

### Sweet & Savoury · Juices · Soft Drinks

| Phân loại | Tên món | Giá (,000 VND) |
| :--- | :--- | :---: |
| **Sweet & Savoury** | Chocolate Cookie | **50** |
| **Sweet & Savoury** | Miso Cookie | **50** |
| **Sweet & Savoury** | Croissant | **65** |
| **Sweet & Savoury** | Mushroom Pie | **120** |
| **Juices** | Orange / Apple / Cranberry / Pineapple / Lemonade | **65** |
| **Junbucha** | Salted Apricots *(Champagne of Kombucha)* | **120** |
| **Junbucha** | Kumquat Jasmine *(Champagne of Kombucha)* | **120** |
| **Junbucha** | Lychee Osmanthus *(Champagne of Kombucha)* | **120** |
| **Refreshing** | Still Water | **40** |
| **Refreshing** | Coke \| Sprite \| Tonic \| Ginger Ale | **50** |
| **Refreshing** | Singha Soda \| Redbull | **70** |
| **Refreshing** | Saigon Special Beer | **80** |

### Coffee & Tea · Always Extra

| Phân loại | Tên món | Phục vụ | Giá (,000 VND) |
| :--- | :--- | :---: | :---: |
| **Coffee & Tea** | Espresso | HOT | **55** |
| **Coffee & Tea** | Espresso Tonic | COLD | **85** |
| **Coffee & Tea** | Long Black | HOT / COLD | **55** |
| **Coffee & Tea** | Cà Phê Sữa | HOT / COLD | **65** |
| **Coffee & Tea** | Bạc Xỉu | HOT / COLD | **70** |
| **Coffee & Tea** | Latte | HOT / COLD | **75** |
| **Coffee & Tea** | Mocha | HOT / COLD | **85** |
| **Coffee & Tea** | Chocolate | HOT / COLD | **75** |
| **Coffee & Tea** | Coconut Coffee | COLD | **85** |
| **Coffee & Tea** | Coconut Chocolate | COLD | **85** |
| **Coffee & Tea** | Salted Coffee | COLD | **85** |
| **Coffee & Tea** | Earl Grey / Jasmine | HOT | **85** |
| **Always Extra** | + Meiji Milk | Add-on | **25** |
| **Always Extra** | + Chocolate / Caramel Syrup | Add-on | **15** |
| **Always Extra** | + Flavour Syrup | Add-on | **25** |

---

## Phân Tích Cấu Trúc Giá (Pricing Architecture Insights)

1. **Thang giá theo ca rất rõ nét (Day-to-Night Ladder):**
   - **Ban ngày (Café Bar):** **55.000 – 85.000 đ** cho cà phê/trà/nước ép + bánh **50.000 – 120.000 đ** *(mức AOV dự kiến 90k–160k/khách chưa thuế)*.
   - **Chuyển ca chiều–tối (Sober-curious / Non-alcoholic):** **Junbucha 120k** và **Mocktails 180k** giữ biên lợi nhuận cao với nhóm khách không uống cồn hoặc đi làm về sớm.
   - **Tối (Bar / Sound Lab):** **Beer 80k**, **Wine by glass / entry pours 170k**, **Classic cocktails 220k**, **Signature cocktails 230–250k**, đồng bộ với ngưỡng **minimum spend 350k/người áp dụng cho Thứ 6 (Hip Hop Night) & Thứ 7 (House Night) 22:00–01:00** trên [Eventbrite](https://www.eventbrite.com/o/cur8-121874783130) *(Thứ 4 Live Music và NYE 31/12 không ghi minimum spend)*. 2 khách hàng trên [Google Maps live](file:///Users/apple/fnb-business-analyze/case-study/cur8/assets/gmaps/gmaps_cur8_reviews.png) tự khai mức chi **`₫200–300K`** và **`₫300–400K/người`**. *(Lưu ý: mức `600–700k/khách` Founder Vũ Trần nêu trên [Znews (20/12/2026)](https://lifestyle.zingnews.vn/chi-tien-trieu-den-bar-chi-de-nghe-nhac-o-tphcm-post1704379.html) chỉ là lời nói miệng `[T3: Unverified Self-Report]`, chưa có bill/chứng từ kiểm chứng.)*
   - **Nhóm bàn (Group Sharing):** **Wine bottle 1,01 – 2,52 triệu đ** và **Spirits bottle 1,75 – 5,94 triệu đ** (tặng kèm 4 mixers). Ví dụ một chai *Stoli Premium* giá 1,75 triệu tương đương ~10,3 lần giá rót lẻ 170k (chưa tính 4 mixers) — đẩy mạnh giá trị đơn hàng trung bình ở phòng sức chứa nhỏ (30 ngồi / 50 đứng).
2. **Thiết kế thực đơn phục vụ cả khách quốc tế & ăn chay:** Toàn bộ mô tả tiếng Anh, tất cả 4 món **Pasta từ Apero** đều có tùy chọn chay (*vegetarian option*), đồng thời giữ **Cà Phê Sữa / Bạc Xỉu / Salted Coffee / Coconut Coffee / Pizzetta Bò Kho** tạo nét địa phương dễ hiểu cho du khách.
3. **Điểm lưu ý về chất lượng hiển thị menu (cập nhật 28/12/2026):** Món `LEAVE ME ALONE` dùng hiệu ứng gạch ngang theo **phong cách thiết kế** *(đã xác nhận vẫn đang bán, không phải sold out)*; có lỗi chính tả nhỏ `"Shurb"` (thay vì *Shrub*) và `"Freshing"` (thay vì *Refreshing*). Không có mục giá **đĩa than** hay **combo/happy hour** trên `/menu`.
