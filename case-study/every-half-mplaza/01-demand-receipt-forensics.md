# 01. Điều Tra Nhu Cầu, Chứng Từ & Menu Baseline — Every Half mPlaza (`Unit 10C`)

> **Phương pháp:** Thay vì đoán doanh thu từ cảm tính đông khách, Stage 2 khóa hạ tầng hóa đơn, kiểm chứng bảng giá **Menu Baseline đồng giá** và tính ra **ngưỡng sản lượng hòa vốn / mục tiêu `15%` EBIT** ở kịch bản **Cơ sở (Base Case)** — chuẩn bị đầu vào trực tiếp cho Stage 3.
> **Ràng buộc:** Không hiển thị kịch bản Thấp/Cao; không lấy AOV đơn B2B mua nhóm làm AOV bán lẻ; chỉ ghi nhận chứng từ thực sự kiểm tra được.

---

## 1. Hạ tầng POS & Hóa đơn Điện tử `[T1: Fact]`

- **Hệ thống bán hàng (POS):** **`iPOS.vn` (`FABi`)** — xác minh từ bill nhiệt hệ thống Every Half (`MST 0316718291`), định dạng mã đơn **`DDxxxx`** (`DD` là ngày trong tháng, `xxxx` là số thứ tự đơn lũy kế trong ngày) *(S06–S08 trong repo)*.
- **Hệ thống hóa đơn điện tử (HĐĐT):** **`M-INVOICE`** khởi tạo từ máy tính tiền (`M`-series, `MCCQT` 23 ký tự `M1-YY-LY0RV-NNNNNNNNNNN`), thuế suất **VAT `8%`** *(S04–S05 trong repo)*.
- **Ghi chú chứng từ tại chi nhánh mPlaza:**
  - **Không tìm thấy (`0`) hóa đơn GTGT hay bill nhiệt POS công khai riêng của mPlaza (`39 Lê Duẩn`)** sau khi rà Google Search, `scribd.com`, `tiktok.com` và hơn 40 ảnh người dùng trên Google Maps. *(Các bài đăng nhắc "hóa đơn trên 100.000đ" chỉ là chương trình tặng túi tote).*
  - Trong 1 ảnh cận cảnh hệ 4 vòi tap của mPlaza có xấp bill nhiệt in logo `EVERY HALF` nhưng bị lật ngược/gấp nên **không đọc được `Số HĐ` — tuyệt đối không suy đoán**.
  - Các hóa đơn/bill công khai của chuỗi (`Ngô Văn Năm 1C25MVN #10049`, `Ngọc Hà 1C26MAR #2399`, `Sala #120244`, `Ngô Văn Năm #200245`) chỉ dùng để **chứng minh hạ tầng `iPOS + M-INVOICE` và VAT `8%`**, **không** dùng làm sản lượng riêng của mPlaza.

---

## 2. Khảo sát Thực địa Số — Google Maps mPlaza `[T1: Fact]`

- **Địa điểm:** `Every Half Coffee Roasters - mPlaza` (`mPlaza, 39 Lê Duẩn, P. Sài Gòn, Q.1, TP.HCM`) · **`4,9★ / 73 đánh giá`** · Mức giá hiển thị **`₫1–100.000/người`** · SĐT **`0838 999 057`**.
- **Giờ mở cửa (mâu thuẫn đã ghi ở `MG-01`):**
  - Google Maps hiển thị **`07:00 – 18:00` cả 7 ngày/tuần** *(đã kiểm tra trực tiếp tối CN ~21:50 báo `Closed · Opens 7 AM Mon`)*.
  - Website `everyhalf.vn/location` ghi **`07:00 – 21:30` mỗi ngày**.
  - Case study tạm dùng **`07:00 – 18:00`, `30` ngày/tháng** (nếu gọi xác minh thấy nghỉ CN thì số bill/ngày hòa vốn phải nâng tương ứng — xem `26` ngày/tháng trong phần thuyết minh Stage 3).
- **Popular Times:** **Không hiển thị** trên Google Maps (`hasPopular: false`, chi nhánh mới ~`7` tháng tuổi và có `73` đánh giá).
- **Tín hiệu lưu lượng định tính từ reviews:**
  - Đông mạnh vào **giờ cao điểm / giờ trưa**, khách văn phòng thiên về mang đi (*Hien Anh Dao*: *"giờ trưa khá đông, phù hợp mua mang đi"*; *Toan Nguyen*: *"Xếp hàng lâu"*, chờ `10–30 min`, `Take out`; *Bùi Thị Lệ Thúy*: *"khá đông vào giờ cao điểm"*).
  - Bảng quầy `DON'T SKIP BREAKFAST Từ 7 AM - 11 AM` cho thấy quán đẩy thêm khung sáng.
  - Sức chứa khoảng **`~24` chỗ ngồi** (*Kien Quoc Bui*), quầy mở với máy `La Marzocco`.

---

## 3. Kiểm chứng Menu Baseline Đồng Giá `[T1: Fact]`

- **Kết quả đối chiếu:** Kiểm tra trực tiếp bảng giá niêm yết hiện hành trên kênh ứng dụng giao hàng tại **4 chi nhánh TP.HCM** (**mPlaza**, **Thi Sách**, **Saigon Riverside**, **Sala**) xác nhận **Every Half đồng giá 100% giữa các chi nhánh** — mPlaza **không** đắt hơn chi nhánh khác. Website `everyhalf.vn/product` cũng bán đồng giá toàn quốc 27 sản phẩm CPG & merch (không đăng menu đồ uống/bánh).
- **Khung giá Menu Baseline dùng trong mô hình:**
  - **Cà phê truyền thống:** Cà phê đen `50.000đ`, Cà phê sữa `50.000đ`, Bạc xỉu `60.000đ`.
  - **Cà phê máy:** Americano `60.000đ`, Latte / Cappuccino / Cara-melting `70.000đ` *(miễn phí chọn sữa tươi hoặc Oat Milk)*, Espresso tonic / Pumpkin latte `75.000đ`.
  - **Cà phê sáng tạo:** Mango Pomegranate Cold Brew / Nitro coldbrew `60.000đ`, Nitro coldbrew tonic `65.000đ`, Coldbrew dark purple / citrus punch `80.000đ`, Coldbrew coconut blossom / golden berry `85.000đ`.
  - **Melon Collection & Chocolate:** Melon coffee latte / Fresh melon juice `75.000đ`, Forest green / Melon matcha latte / Specialty Chocolate `85.000đ`.
  - **Trà – Sữa:** Oat milk `45.000đ`, Kombucha coffee tonic `60.000đ`, Pink guava / Mango nitro oolong tea `65.000đ`, Matcha / Houjicha / Genmaicha latte *(thường & Oat Milk)* / Osmanthus Matcha `80.000đ`, Mint specialty chocolate `85.000đ`.
  - **Thức uống trái cây:** Minty Watermelon Juice / Homemade ginger ale `55.000đ`, Coffee ginger ale `60.000đ`, Lovely lips `75.000đ`, Golden berry `80.000đ`, Golden osmanthus `85.000đ`.
  - **Bánh ngọt (niêm yết menu hiện hành):** Sausage Puff / Lemon Cream Cruffin / Chocolate suisse `60.000đ`, Daily croissant `65.000đ`, Pain aux raisins `70.000đ` *(ảnh tủ bánh thực tế tại quầy mPlaza thấy dải thẻ giá `45k – 75k`, gồm `Salt Croissant 65k` và `... & Cheese 75k`)*.
  - **CPG & Quà tặng (`everyhalf.vn/product`):** Hạt rang VN 200g `150k–250k`, hạt ngoại `235k–420k`, Drip bag lẻ `15k–22k`, hộp 10 gói `185k`, combo 6 gói New Crop `130k`, merch `180k–1.180k`.

---

## 4. Quy đổi `Gross → Net AOV` & Ngưỡng Sản lượng Cần đạt (`MG-02`)

- **Công thức chuẩn:** `Net Price = Gross ÷ (1 + 8% VAT) × (1 − 4% chiết khấu bình quân)`.
- **Giá món trung bình gia quyền** (theo cơ cấu `30` món ở Stage 3): **`66.650đ` Gross / món** = **`59.244đ` Net / món**.
- **Tách AOV bán lẻ vs đơn B2B:** Tuyệt đối **không** lấy đơn HĐĐT B2B (`5–8 ly`, `360k–495k`) làm AOV bán lẻ. Với giỏ hàng bán lẻ ~`1,62–1,65 món/bill`, **`Net AOV` baseline = `96.000đ/bill`** (`Gross ≈ 108.000đ/bill`) — khớp vùng `₫1–100.000/người` hiển thị trên Google Maps.

| Mốc đối chiếu (`mPlaza`, `30` ngày/tháng, Cơ sở) | `Net AOV` (`đ`) | Số đơn / ngày | Doanh thu thuần / tháng (`Tr VNĐ`) | Ý nghĩa |
| :--- | :---: | :---: | :---: | :--- |
| **`M_BREAKEVEN`** — Hòa vốn `EBIT = 0` | `96.000` | **`119`** | **`343,8`** | Ngưỡng đủ trả toàn bộ Rent, Labor, OpEx & D&A |
| **`M_REF_370`** — Mốc doanh thu V1 cũ | `96.000` | **`128`** | **`370,0`** | Chỉ còn **`+17,2 tr` (`4,7%`)** Store EBIT |
| **`M_TARGET_15`** — Mục tiêu `15%` Store EBIT (DSG) | `96.000` | **`155`** | **`445,4`** | Chuẩn quán trưởng thành ngành specialty |

*(Lưu ý: với `Net AOV 96.000đ`, `119 × 30 × 96.000 = 342,7 tr`, `128 × 30 × 96.000 = 368,6 tr`, `155 × 30 × 96.000 = 446,4 tr` — chênh dưới `0,5%` do làm tròn số đơn nguyên/ngày).*
