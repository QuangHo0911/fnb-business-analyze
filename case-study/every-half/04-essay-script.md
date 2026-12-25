# 04. Kịch Bản Visual Essay (6 Hồi · 17 Steps) — Every Half Coffee Roasters

> **H1 (Answer-First):** Every Half giữ giá 50.000–85.000 đồng và lãi quán 14,75% nhờ ba đòn bẩy chi phí, còn quy mô 47 quán đưa tập đoàn qua hòa vốn
> **Deck:** Tại mốc 47 cửa hàng cuối năm 2026 sau khi gọi 11 triệu USD, chuỗi ước đạt 22 tỷ đồng doanh thu và 0,93 tỷ đồng lãi hoạt động mỗi tháng. Bốn đòn bẩy hậu trường giải thích biên lãi hiện tại, còn áp lực vốn mở mới, gom hạt mùa vụ và duy trì tần suất sẽ quyết định chặng tiến tới 100 quán.
> **Chuẩn áp dụng:** Analytic Rubric v1.1 (`C1–C6`) · `design-os-vietnamese` (`0` lỗi, `0 PLAIN006`, `0 PLAIN007`) · Đồng bộ 1-1 với [index.html](./index.html).

---

## Hồi 0 · Bối cảnh mở màn & Cảnh thực tế tại quầy

Lúc 18 giờ 25 phút ngày thứ Bảy 12/09/2026, một vị khách thanh toán hai ly sữa yến mạch nóng tại cửa hàng Every Half ở khu đô thị Sala, TP. Thủ Đức. Trên tờ hóa đơn in ra từ quầy thu ngân, dãy số thứ tự đã nhảy tới con số 244, trong khi quán vẫn còn ba tiếng nữa mới đóng cửa.

Với các quán cà phê đặc sản độc lập, bán một ly nước giá 50.000 đến 85.000 đồng và giữ lượng đơn đều đặn như vậy là bài toán khó. Phần lớn quán thủ công bán 90.000 đến 180.000 đồng mỗi ly với tệp khách hẹp, còn chuỗi đại trà có giá mềm hơn nhưng phải đấu giá mặt bằng ngã tư đắt đỏ và chạy nhiều khuyến mãi.

Every Half chọn khoảng trống ở giữa: cà phê đặc sản dễ tiếp cận cho thói quen uống hằng ngày. Khi công bố vòng Series A trị giá 8 triệu USD vào tháng 7/2026, quỹ DSG Consumer Partners cho biết các cửa hàng ổn định giữ biên lợi nhuận quanh 14% đến 16%. Để hiểu con số đó đến từ đâu, hãy bắt đầu từ chính những tờ hóa đơn công khai tại quầy.

---

## Hồi 1 · Chứng cứ sản lượng từ hóa đơn công khai

### Step 0 · Một tờ hóa đơn lẻ tại Sala tiết lộ nhịp bán vượt 240 đơn mỗi ngày
Every Half là doanh nghiệp tư nhân nên không công bố doanh thu. Tuy vậy, tờ phiếu thanh toán từ phần mềm iPOS đánh số theo quy tắc ngày kèm số thứ tự đơn, nên dãy `120244` tại Sala cho thấy quán đạt 244 đơn ngay trước giờ tối. Tại chi nhánh Ngô Văn Năm ở Quận 1, một hóa đơn chụp lúc 20:14 cũng ghi nhận số thứ tự 245 trong ngày.

### Step 1 · Mã thuế 23 ký tự cho thấy lượng đơn toàn chuỗi cần đọc thận trọng vì lệch kỳ Tết giữa 2025 và 2026
Trên hóa đơn điện tử khởi tạo từ máy tính tiền, 11 chữ số tự tăng trong mã cơ quan thuế (`M1-YY-LY0RV-NNNNNNNNNNN`) phản ánh tổng lượng hóa đơn lũy kế của toàn công ty từ đầu năm. Tính từ hai hóa đơn ngày 11/02/2025 (44.285 đơn sau 42 ngày) và 30/01/2026 (108.665 đơn sau 30 ngày), tốc độ ra đơn tăng từ 1.054 lên 3.622 đơn mỗi ngày, tuy nhiên chưa đủ cơ sở kết luận tăng trưởng cùng kỳ năm trước vì kỳ 2025 ôm Tết Ất Tỵ còn kỳ 2026 trước Tết Bính Ngọ.

**Chốt Hồi 1:** Lưu lượng thực tăng từ 1.054 lên 3.622 đơn/ngày (chưa đủ cơ sở kết luận YoY do lệch kỳ Tết) là điều kiện cần, nhưng bán nhiều vẫn có thể lỗ nếu biên mỗi ly bị bào mòn bởi giá hạt đặc sản và tiền thuê. Hồi 2 mở tờ cấu trúc 100 đồng doanh thu tại quán để truy xem lãi 15% đến từ đâu.

---

## Hồi 2 · Mỗi 100 đồng doanh thu quán giữ lại 14,75 đồng lãi sau khấu hao

### Step 2 · Cứ 100 đồng doanh thu tại quán, Every Half giữ lại khoảng 15 đồng lãi sau khấu hao
Nối tiếp nhịp tăng từ 1.054 lên 3.622 đơn/ngày (chưa đủ cơ sở kết luận YoY do lệch kỳ Tết) ở Hồi 1, bước kế tiếp là soi xem mỗi đơn hàng giữ lại bao nhiêu tiền tại quán. Mỗi cửa hàng dành khoảng 30,5% cho giá vốn, 18,5% cho nhân sự, 30,0% cho mặt bằng và vận hành, cùng 5,75% khấu hao đầu tư ban đầu. Phần còn lại là Store EBIT đạt 14,75%, nằm chính giữa dải 14% đến 16% mà DSG Consumer Partners công bố.

### Step 3 · Tự rang hạt Việt Nam kéo giá vốn xuống 3.300–4.300 đồng mỗi shot *(Đòn bẩy 1 — tác động đơn vị)*
Khối giá vốn 30,5% chịu chi phối lớn từ tiền hạt cà phê. Quán độc lập mua hạt rang sẵn giá 450.000 đến 650.000 đồng mỗi kg tốn 9.000 đến 13.000 đồng mỗi ly. Every Half thu mua trực tiếp từ nông hộ Đắk Lắk, Cầu Đất, Điện Biên rồi tự rang bằng máy Loring S15 và Giesen, kéo giá vốn hạt Fine Robusta tới quầy còn 3.300 đến 4.300 đồng mỗi shot, rẻ hơn 5.000 đến 8.000 đồng mỗi ly. Bài toán chi phí vốn của xưởng rang được mổ xẻ riêng ở Hồi 4.

### Step 4 · Chính sách miễn phí đổi sữa yến mạch thực chất giúp giảm 3.500 đồng tiền sữa mỗi ly *(Đòn bẩy 2)*
Bên cạnh tiền hạt, sữa là cấu phần lớn thứ hai trong ly đồ uống nền espresso. Mỗi ly Latte dùng khoảng 180 ml sữa: tính theo giá sỉ theo thùng tại TP.HCM, sữa tươi thanh trùng Meiji tốn khoảng 9.700 đồng mỗi ly, còn sữa yến mạch Oatside Barista chỉ tốn khoảng 6.200 đồng mỗi ly. Khách không mất thêm phụ thu, còn quán hạ trực tiếp 3.500 đồng giá vốn mỗi ly đổi sữa.

### Step 5 · Đóng cửa lúc 18 giờ tại sảnh văn phòng kéo tỷ lệ nhân sự xuống còn 16,6% *(Đòn bẩy 3)*
Nếu hai đòn bẩy đầu giữ giá vốn quanh 30,5%, thì mặt bằng và nhân sự quyết định cửa hàng có sống khỏe qua giờ thấp điểm. Thay vì trả 20% đến 25% doanh thu cho ngã tư đắt đỏ, chuỗi vào sảnh cao ốc và shophouse để khóa tiền thuê quanh 15% đến 16%. Tại sảnh văn phòng như mPlaza hay The Hallmark, quán đóng cửa lúc 18 giờ để cắt trọn ca tối, kéo chi phí nhân sự đầy đủ xuống 16,6% doanh thu.

### Step 6 · Mỗi mô hình mặt bằng đổi tốc độ hoàn vốn lấy độ ổn định cuối tuần
Cắt ca tối giúp nhóm sảnh văn phòng lãi tới 20,5%, nhưng mô hình này không gánh được doanh thu thứ Bảy và Chủ Nhật. Trong bảng 5 biến thể, nhóm sảnh văn phòng có vốn bình quân 800 triệu đồng nên hoàn vốn khoảng 8 tháng, còn shophouse 2 tầng như Sala tốn gần 2 tỷ đồng nhưng giữ dòng tiền đều cả cuối tuần. Riêng chi nhánh mPlaza khảo sát thực địa ở hồ sơ độc lập có mặt bằng lớn hơn khoảng 70 m² và CapEx ước 1,43 tỷ đồng, nên cần thận trọng khi ngoại suy từ mức bình quân nhóm này.

**Chốt Hồi 2:** Ba đòn bẩy tại quán đưa Store EBIT lên 14,75%, nhưng lãi từng quán vẫn có thể bị bộ máy văn phòng nuốt hết. Hồi 3 phóng từ một quán ra toàn bộ 47 cửa hàng để xem chuỗi vượt điểm hòa vốn tập đoàn ở mốc nào.

---

## Hồi 3 · 47 cửa hàng bù trừ dòng tiền và gánh trọn chi phí trụ sở

### Step 7 · 47 cửa hàng tập trung 72% tại TP.HCM để dồn mật độ giao nhận hạt rang
Từ cấu trúc lãi từng quán ở Hồi 2, danh sách chính thức gồm 34 điểm tại TP.HCM, 8 tại Hà Nội, 3 tại Đà Nẵng và Hội An, cùng 2 tại Đà Lạt và Bình Dương. Mật độ cao ở TP.HCM tạo nền tảng tối ưu chi phí vận chuyển nội bộ trước khi nhân rộng ra tỉnh khác.

### Step 8 · Mỗi nhóm mặt bằng gánh một khung giờ riêng để dòng tiền không bị hụt cuối tuần
Gom 47 điểm bán theo biến thể mặt bằng: 10 điểm sảnh văn phòng thu sản lượng từ thứ Hai đến thứ Sáu; 14 điểm shophouse dân cư giữ nhịp cuối tuần; 11 quán nhà phố lõi và flagship đóng góp doanh thu quanh 580 triệu đồng mỗi quán; 12 điểm trong khách sạn M Village, Somerset hay kiosk làm phòng thử nghiệm vốn nhẹ.

### Step 9 · Vượt mốc 35 cửa hàng, lãi từ các quán bắt đầu đủ nuôi trọn bộ máy văn phòng tổng *(Đòn bẩy 4)*
Bốn nhóm mặt bằng bù trừ giúp doanh thu ổn định, nhưng lãi ở tầng công ty mẹ phụ thuộc vào chi phí G&A khoảng 2,25 tỷ đồng mỗi tháng. Ở quy mô 14 quán giữa năm 2025, tổng lãi cửa hàng chưa đủ gánh HQ và xưởng rang. Khi lên 47 quán với 22 tỷ đồng doanh thu hợp nhất ước tính, tỷ lệ G&A nén xuống 10,2%, đưa lãi hoạt động dương lên khoảng 0,93 tỷ đồng mỗi tháng.

### Step 10 · Cửa hàng đã tự sinh lời, nhưng Every Half vẫn cần vốn Series A cho hai nút thắt tiền mặt
Lãi hoạt động dương 0,93 tỷ đồng đặt ra câu hỏi ngược: tại sao chuỗi vẫn cần 8 triệu USD vòng Series A? Thứ nhất là tốc độ mở 20 quán mỗi năm ngốn khoảng 3,4 tỷ đồng CapEx và cọc mỗi tháng, trong khi dòng tiền hoạt động 2,4 tỷ mới tự gánh khoảng 70%. Thứ hai là vốn lưu động mùa vụ 8 đến 10 tỷ đồng để gom hạt nhân xanh mỗi vụ thu hoạch tháng 11 đến tháng 2.

**Chốt Hồi 3:** Đòn bẩy quy mô đã giúp 47 quán tự nuôi bộ máy văn phòng, nhưng quyết định tự rang hạt lại biến thành nút thắt vốn mùa vụ lớn. Hồi 4 quay lại kiểm định điều kiện biên của Đòn bẩy 1 xem khi nào xưởng rang thực sự tạo lợi thế bền vững.

---

## Hồi 4 · Xưởng rang nội địa chỉ thắng khi đặt đúng tầng và vượt 20–40 quán

### Step 11 · Every Half tránh hai cực đại trà và nhập khẩu ngoại nhờ xưởng rang nội địa
Đòn bẩy 1 ở Hồi 2 cho thấy lợi ích 5.000 đến 8.000 đồng mỗi ly, nhưng xưởng rang đặt sai phân khúc vẫn dễ hụt công suất. Các chuỗi đại trà như Highlands với nhà máy 500 tỷ PROBAT chạy sản lượng hàng nghìn tấn bán giá bình dân; còn XLIII nhập khẩu 100% hạt micro-lot quốc tế nên bán 90.000 đến hơn 300.000 đồng mỗi ly. Every Half đặt xưởng rang kép Loring S15 và Giesen ngay tại Thảo Điền để lấp khoảng trống ở giữa.

### Step 12 · Tự mở xưởng rang chỉ thắng khi vượt ngưỡng sản lượng và kiểm soát được vốn mùa vụ
Đặt xưởng rang ngay Thảo Điền giúp giữ trải nghiệm đặc sản, nhưng tự rang chỉ có lợi về chi phí khi vượt ngưỡng công suất. Tự rang sau hao hụt bay hơi 14% đến 18% kéo giá vốn hạt xuống 150.000 đến 260.000 đồng mỗi kg, song kèm định phí máy móc và ngưỡng hòa vốn sản lượng tối thiểu từ 20 đến 40 cửa hàng trở lên. Vùng trồng nội địa 8 ha lên 18 ha tránh tỷ giá USD nhưng đòi hỏi vốn ứng trước mỗi vụ thu hoạch. Nếu sản lượng chậm lại hoặc giá nhân xanh nội địa bật tăng kéo dài, chi phí cố định xưởng rang sẽ đảo chiều thành gánh nặng.

**Chốt Hồi 4:** Để dàn máy Loring chạy vượt điểm hòa vốn mà không phải phá giá xả hàng, chuỗi cần giữ nhịp bán đều trên 3.600 đơn mỗi ngày. Hồi 5 soi nhanh lớp vận hành giữ tần suất khách hàng, kèm giới hạn bằng chứng khi thiếu số giữ chân nội bộ.

---

## Hồi 5 · Bốn điểm chạm giữ tần suất thay thế khuyến mãi giảm giá 50%

### Step 13 · Quầy mở Modbar hỗ trợ bán chéo món biên cao ngay tại điểm chạm đầu
Để nuôi công suất xưởng rang ở Hồi 4 mà không giảm giá 50%, chuỗi tựa vào thiết kế hành trình khách hàng. Đây là giả thuyết vận hành tầng 3 rút từ hiện trường vì công ty chưa công bố số liệu chuyển đổi nội bộ. Tại chặng đặt món S2, hệ thống Modbar âm bàn bỏ khối máy pha chắn tầm mắt giúp barista trò chuyện thẳng và gợi ý nâng cấp lên dòng specialty hoặc bánh nướng.

### Step 14 · Chuyển từ thẻ giấy sang Zalo Mini App để giữ dữ liệu, nhưng phải trả giá bằng bài toán tốc độ
Tại quầy gọi món S2, việc chọn nước nhanh cần song hành với thanh toán mượt S3. Bill nhiệt iPOS in sẵn mã QR xuất hóa đơn VAT 8% trong 2 giờ giữ ổn định các đơn nhóm văn phòng 360.000 đến 495.000 đồng. Tuy nhiên, việc ngừng thẻ tích điểm giấy giữa năm 2026 lập tức tạo ma sát thao tác đối với nhóm khách mua gấp giờ sáng.

### Step 15 · Thiết kế tách hai nhịp giữ dòng tiền cả tuần, còn Cupping nâng mức sẵn lòng trả
Sau thanh toán nhanh ở S3, chặng thưởng thức S5 phục vụ vai trò giữ khách ngồi lại của nhóm Shophouse và M Village nhờ mảng xanh, bàn dài và góc thân thiện thú cưng. Các buổi Cupping và Workshop giúp giảm độ nhạy giá, đi kèm rủi ro quá tải và ồn cuối tuần tại các điểm đông khách.

### Step 16 · Loyalty hai động cơ kéo tần suất uống trong tuần, còn Drip Bag mở rộng doanh thu về nhà
Khép lại vòng trải nghiệm tại quán, bước S6 dùng cơ chế Loyalty kép gồm mua 10 tặng 1 và tích điểm 4 hạng cùng thực đơn mùa vụ thay cho voucher giảm sâu. Ở bước rời quán S7, kệ hộp Drip Bag và túi hạt 250 g mở thêm doanh thu đa kênh trên web, sàn và siêu thị.

**Chốt Hồi 5:** Tỷ lệ mua lặp lại và doanh thu CPG chưa có số kiểm toán, nên chưa thể kết luận chênh lệch số đơn giữa hai hóa đơn (bị nhiễu kỳ Tết) đến chủ yếu từ giữ chân thay vì mở mới. Chi tiết quy trình quầy nằm tại hồ sơ Service Blueprint tách riêng. Hồi cuối đối chuẩn toàn bộ mô hình với Starbucks năm 2024.

---

## Hồi 6 · Đặt cạnh Starbucks, khấu hao và G&A chiếm hơn nửa khoảng cách EBIT 9,8 điểm %

Nối từ năm mảnh ghép ở Hồi 2 đến Hồi 5, phép thử cuối là đặt bảng lãi lỗ hợp nhất cạnh báo cáo kiểm toán FY2024 của Starbucks theo chuẩn US GAAP. Ở quy mô 47 cửa hàng, giá vốn 32,7% và vận hành cửa hàng 44,1% của Every Half đã bám khá sát. Khoảng cách lớn nằm ở khấu hao 6,1% so với 4,2% do mở mới dồn dập và G&A 10,2% so với 7,0% do quy mô còn sớm, cộng lại chiếm 5,1 trong khoảng cách EBIT 9,8 điểm phần trăm. Phản biện cần giữ rõ là Starbucks toàn cầu nhượng quyền gần một nửa mạng lưới nên biên EBIT 15,0% tự nhiên cao hơn chuỗi tự vận hành. Ma trận độ nhạy cho thấy hòa vốn EBIT tập đoàn quanh 360 triệu đồng mỗi quán mỗi tháng; ngay cả khi COGS tăng thêm 4 điểm phần trăm lên 34,5%, EBIT vẫn dương nhẹ 0,35 tỷ đồng.

### Kết luận: Cân bằng bốn đòn bẩy mới quyết định chặng 50 đến 100 quán
Quay lại tờ hóa đơn 244 lúc 18 giờ 25 phút ở Sala, nhịp bán đó chỉ là phần nổi. Every Half giữ giá 50.000 đến 85.000 đồng và lãi quán 14,75% nhờ ba đòn bẩy tại quán gồm tự rang hạt Việt, sữa yến mạch rẻ hơn sữa tươi và mặt bằng né ngã tư đóng cửa 18 giờ, còn đòn bẩy thứ tư từ quy mô 47 quán đưa tập đoàn qua điểm hòa vốn ở mức G&A 10,2%. Lớp giữ tần suất không phá giá vẫn là giả thuyết tầng 3 chờ số liệu kiểm toán. Luận điểm sẽ yếu đi ở chặng 50 đến 100 quán nếu chất lượng pha chế trượt khi mở nhanh, giá nhân xanh tăng mạnh kéo dài, hoặc kênh CPG chậm trở thành nguồn lãi thứ hai.

---

## Phụ lục. Về dữ liệu, phương pháp & minh bạch hình minh họa

Phân tầng ba cấp `[T1/T2/T3]` giống mục `#method` trong [index.html](./index.html). Bốn tranh màu nước tạo bằng AI (`image-generator` trên Antigravity) theo house style `japanese-ink-warm-watercolor`, chỉ mang tính minh họa bối cảnh.

---

## Bản tóm tắt độc lập rút từ toàn bài (TL;DR — chưng cất sau cùng)

- **Kết luận & chứng cứ sản lượng:** Mã cơ quan thuế trên hóa đơn điện tử công khai cho thấy nhịp ra đơn toàn chuỗi cần đọc thận trọng vì lệch kỳ Tết giữa 2025 và 2026, từ 1.054 lên 3.622 đơn mỗi ngày, khớp công bố doanh thu tăng hơn ba lần. Nhờ vậy chuỗi giữ được giá 50.000 đến 85.000 đồng mà vẫn đạt ước tính 14,75% lãi tại quán.
- **Bốn đòn bẩy chi phí chính:** 1 là tự rang hạt Việt kéo giá vốn còn 3.300 đến 4.300 đồng mỗi shot, rẻ hơn mua ngoài 5.000 đến 8.000 đồng mỗi ly. 2 là miễn phí đổi sữa yến mạch Oatside giảm thêm 3.500 đồng mỗi ly so với sữa tươi Meiji. 3 là sảnh văn phòng đóng cửa lúc 18 giờ nén nhân sự còn 16,6% và thuê 15% đến 16%. 4 là vượt mốc 35 quán giúp 47 điểm bán nén chi phí trụ sở G&A xuống 10,2%.
- **Cái giá vốn của tăng trưởng và xưởng rang:** Tự rang chỉ tối ưu từ 20 đến 40 quán trở lên và buộc công ty ứng 8 đến 10 tỷ đồng gom hạt mùa vụ mỗi năm. Cộng thêm tốc độ mở 20 quán mới ngốn 3,4 tỷ đồng mỗi tháng trong khi dòng tiền hoạt động mới tạo 2,4 tỷ, chuỗi vẫn cần vốn Series A 8 triệu USD.
- **Lớp giữ khách không phá giá và đối chuẩn rủi ro:** Quầy mở Modbar, hóa đơn VAT 8%, Zalo Mini App, Loyalty kép và kệ Drip Bag hướng tới giữ tần suất thay cho giảm giá 50%, dù mức nâng chuyển đổi là giả thuyết tầng 3 chưa có số kiểm toán. So với Starbucks, khoảng cách lớn nằm ở khấu hao 6,1% so với 4,2% và G&A 10,2% so với 7,0%; điểm hòa vốn tập đoàn quanh 360 triệu đồng mỗi quán mỗi tháng. Luận điểm sẽ yếu đi nếu tốc độ mở quán làm lệch chất lượng, giá nhân xanh tăng mạnh kéo dài hoặc kênh đóng gói chậm thành nguồn lãi thứ hai.
