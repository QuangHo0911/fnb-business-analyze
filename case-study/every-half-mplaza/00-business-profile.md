# 00. Hồ Sơ Doanh Nghiệp & Bối Cảnh Chi Nhánh — Every Half Coffee Roasters (mPlaza, `Unit 10C`)

> **Trọng tâm case study:** Phân tích đơn lẻ chi nhánh **Every Half Coffee Roasters - mPlaza (`STORE #31`, `Phòng 10C, Tầng Trệt, mPlaza Saigon, 39 Lê Duẩn, Q.1, TP.HCM`)** theo sườn **3 bước tính ngược** *(Quan sát hiện trường/ảnh → Tra đơn giá thị trường → Chia biên đóng góp ra số hóa đơn hòa vốn/ngày)*. Chỉ trình bày **kịch bản Cơ sở (Base Case)** — không phải số nội bộ công ty.
> **Ngày lập:** 21/12/2026 | **Phạm vi chuỗi đối chiếu:** 47 cửa hàng (`everyhalf.vn`)

---

## 1. Pháp nhân & Lịch sử Vốn `[T1: Fact]`

- **Tên pháp nhân:** CÔNG TY CỔ PHẦN EVERY HALF BEAN (`Every Half Bean Corp`)
- **Mã số thuế:** `0316718291` · **Ngày thành lập:** `22/02/2021` · **Trụ sở chính:** `232/15 Võ Thị Sáu, P. Xuân Hòa (Q.3 cũ), TP.HCM` *(xác minh từ chân trang `everyhalf.vn` và hồ sơ repo `S01`)*.
- **Cổ đông sáng lập & vốn điều lệ:** M Village (`80%`), Trần Lê Minh Trúc (`20%`); CEO/Đại diện pháp luật Võ Duy Phú từ `02/2023`; tăng vốn điều lệ `6,25 → 10 → 13 → 16 (9/2023) → 17,6 (3/2024) → 19,7 tỷ VNĐ (8/2024)` *(theo `daibieunhandan.vn`, `masothue.com`, `thuvienphapluat.vn`, `S01` trong repo)*.
- **Lịch sử gọi vốn & mỏ neo nhà đầu tư:**
  - Seed (`08/2024`, 8 quán), Pre-Series A `3M USD` (`05/2025`, 14 quán), Series A `8M USD` (`07/2026`, 36 quán) từ **Openspace Capital** và **DSG Consumer Partners** (`S02` trong repo).
  - Doanh thu chuỗi tăng hơn `3x YoY`; **Store Operating Margin của cửa hàng trưởng thành ở mức `mid-teens (14%–16%)`** `[T1: DSG Consumer Partners, 07/2026]`.
  - Điểm đánh giá Google trung bình toàn chuỗi `4,8★` (`S02`), riêng **mPlaza đạt `4,9★ / 73 đánh giá`** `[T1: google.com]`.

---

## 2. Định vị, Khách hàng & Bối cảnh Cửa hàng mPlaza (`Unit 10C`)

- **Luận điểm trung tâm (Core Thesis):** Case study này kiểm tra câu hỏi thực tế của người đi uống cà phê: *"Quán nhìn đông giờ trưa như Every Half mPlaza thực chất tốn bao nhiêu mỗi tháng và phải bán bao nhiêu hóa đơn mỗi ngày mới hòa vốn rồi đạt biên `15%`?"* Bằng cách bóc tách ngược chi phí **mức Cơ sở**, bài phân tích cho thấy **mặt bằng khối đế hạng A (`~70 m²`, thuê + CAM chưa VAT `110,2 tr/tháng`) và dàn thiết bị specialty (`CapEx 1.431,0 tr`) khiến ngưỡng hòa vốn cao hơn hẳn cảm nhận thông thường**.
- **Hồ sơ chi nhánh mục tiêu:**
  - **Mã cửa hàng:** `STORE #31` — `Every Half Coffee Roasters - mPlaza` `[T1: everyhalf.vn/page/store]`.
  - **Vị trí:** `Phòng 10C (Unit 10C), Tầng Trệt`, bên trong hành lang sảnh tòa nhà **mPlaza Saigon, 39 Lê Duẩn, P. Bến Nghé (P. Sài Gòn), Q.1, TP.HCM** `[T1: google.com, ảnh thực tế]`.
  - **Điện thoại:** `0838 999 057` · **Sức chứa:** `~24 chỗ ngồi`, quầy mở, phòng phụ `STAFF ONLY` `[T1: Google Maps review & 7 ảnh thật]`.
  - **Diện tích ước lượng (kịch bản Cơ sở):** **`70 m²`** *(ngang `~5,0–5,8 m` × sâu `~11–14 m` gồm quầy đảo mở, khu bàn ghế và phòng `STAFF ONLY`)* `[T3: ước từ ảnh]`.
  - **Giờ hoạt động dùng trong mô hình:** **`07:00 – 18:00`** *(theo Google Maps hiển thị cả 7 ngày; ghi nhận mâu thuẫn với `everyhalf.vn` trong Nhật ký Đính chính bên dưới)*.
- **Tệp khách & Mật độ khu vực (`~200–300 m` đi bộ) `[T2: tìm kiếm web]`:**
  - **Tháp văn phòng mPlaza Saigon:** 21 tầng hạng A, NLA **`32.000–35.700 m²`** (*Savills / Cushman & Wakefield / JLL*), tỷ lệ lấp đầy hạng A TP.HCM **`83%–88%`** (*CBRE / Savills*), mật độ **`7–10 m²/người`** (*Maison Office*) → khoảng **`~2.100–3.800` người đi làm thực tế/ngày** sau khi trừ vắng/hybrid.
  - **Khối khách sạn/căn hộ dịch vụ gắn liền:** **JW Marriott Hotel & Suites Saigon** (`305` phòng KS + `260` căn hộ dịch vụ = `565 keys`, `marriott.com`).
  - **Tòa lân cận (trên trục Lê Duẩn):** Deutsches Haus (`33 Lê Duẩn`, `~30.000 m²` NLA), Friendship Tower (`31 Lê Duẩn`, `~13.700 m²` NLA), Diamond Plaza (`34 Lê Duẩn`, VP `~14.400–15.500 m²` NLA).
- **Cạnh tranh trực tiếp & Chia khách nội bộ `[T2]`:**
  - Trong cùng tầng trệt/khu mPlaza đã có **Starbucks**, **Phúc Long**, và **The Coffee Bean & Tea Leaf**.
  - **`Every Half Saigon Tower` (`29 Lê Duẩn`)** nằm cách mPlaza chỉ **`~150–200 m`** (~2 phút đi bộ), tạo rào cản hút khách phía đầu đường Lê Duẩn.

---

## 3. Danh mục Mặt bằng Toàn chuỗi (47 cửa hàng) — Vị trí của mPlaza

Toàn hệ thống Every Half có **47 cửa hàng** (`everyhalf.vn/en/location`, `34 TP.HCM · 8 Hà Nội · 3 Đà Nẵng/Hội An · 2 Đà Lạt/Bình Dương`). Case study này tập trung duy nhất vào **`1` chi nhánh đại diện thuộc nhóm `V1` — mPlaza (`Unit 10C`)**:

| Mã Variant | Nhóm mặt bằng | Số quán toàn chuỗi | Vai trò trong Case Study mPlaza |
| :---: | :--- | :---: | :--- |
| **`V1`** | **Office Lobby & Takeaway** *(mPlaza, The Hallmark...)* | **10** | **Đối tượng chính (`Unit 10C`, mPlaza)** |
| `V2A` | Shophouse Hạng A 2 tầng *(Sala, Vinhomes CP...)* | 4 | Ngữ cảnh chuỗi (đối chiếu đồng giá menu) |
| `V2B` | Shophouse Tiêu chuẩn *(Midtown, Celadon, Times City...)* | 10 | Ngữ cảnh chuỗi |
| `V3` | Townhouse / Flagship *(NVN, HBT, Thảo Điền...)* | 11 | Ngữ cảnh chuỗi |
| `V4` | Hospitality & Kiosk mới *(M Village, Ngọc Hà...)* | 12 | Ngữ cảnh chuỗi |
| **Tổng** | **Toàn hệ thống Every Half** | **47** | *(Mỏ neo chuỗi `Store EBIT 14%–16%`)* |

---

## 4. Mỏ neo Tài chính Công khai & Ràng buộc Dựng bài

| Mỏ neo | Giá trị | Nguồn & Tầng |
| :--- | :--- | :--- |
| Tổng vốn đã công bố | `11M USD` (`3M` Pre-Series A + `8M` Series A) | DSG / Openspace / VIR `[T1]` |
| Biên lợi nhuận cửa hàng trưởng thành | `mid-teens (14%–16%)` Store EBIT | DSG Consumer Partners `07/2026` `[T1]` |
| Giá trị đơn hàng thực tế tại mPlaza | `4,9★ / 73 đánh giá`, `₫1–100.000/người` | Google Maps `[T1]` |
| Số cửa hàng toàn chuỗi | `47` cửa hàng | `everyhalf.vn/en/location` `[T1]` |

**Yêu cầu ràng buộc của case study:**
1. Toàn bộ bảng tài chính và trang web chỉ hiển thị **kịch bản Cơ sở (Base Case)** — không hiển thị cột Thấp / Cao.
2. Hiển thị đầy đủ **5 bảng tính chi tiết** (`1 hạng mục = 1 dòng`): CapEx & Khấu hao (`43` dòng), Mặt bằng `Rent + CAM`, Lương `Total Loaded Labor` (`7` vị trí), OpEx (`8` dòng điện + `19` định phí + `3` biến phí), và `% COGS` theo menu baseline (`30` món).
3. Không nêu tên nền tảng giao hàng cụ thể vốn bị user loại trừ khỏi văn bản case study — dùng cách gọi trung lập *"bảng giá menu đồng giá hiện hành"* / *"kênh ứng dụng giao hàng"*.

---

## 5. Nhật ký Đính chính Đa nguồn (`MG-01` — Corrections Log)

| Hạng mục | Giả định cũ (Baseline V1 trong repo) | Thực tế xác minh lại cho mPlaza (`Unit 10C`) | Tầng & Hành động |
| :--- | :--- | :--- | :--- |
| **Giờ mở cửa mPlaza** | Repo `S07` ghi `7–18h` | **Mâu thuẫn:** Google Maps ghi **`07:00–18:00` cả 7 ngày**; `everyhalf.vn` ghi **`07:00–21:30` mỗi ngày** | Tạm dùng `07:00–18:00` theo Google Maps; gắn checklist gọi `0838 999 057` xác minh |
| **Diện tích `Unit 10C`** | Giả định `30–40 m²` | Quan sát 7 ảnh thật (`~24` chỗ ngồi + quầy đảo mở + phòng `STAFF ONLY`) cho thấy mặt bằng lớn hơn hẳn, **Cơ sở `~70 m²`** | Cập nhật lên **`70 m²`** `[T3]`, cần đo gạch sàn khi thực địa |
| **CapEx thiết bị & fit-out** | Giả định `800 tr` (`36` tháng) | Ảnh thật xác nhận `La Marzocco 2G`, `2× Anfim`, `1` single-dose, `4` vòi Cold Brew/Nitro, tủ bánh, máy làm đá, nội thất ốp gỗ hạng A → **Cơ sở `1.431,0 tr`** (`48` tháng) | Bóc tách 43 dòng `1 item = 1 row` ở Stage 3 |
| **Giá bánh & đồng giá menu** | Repo ghi bánh quầy `55k` (app `+10–15%`) | Ảnh tủ bánh mPlaza thấy `45k / 55k / 60k / 65k / 70k / 75k`; đối chiếu trực tiếp 4 chi nhánh trên kênh giao hàng xác nhận **đồ uống `50k–85k` và bánh `60k–70k` đồng giá 100%** (mPlaza không đắt hơn) | Khóa Menu Baseline đồng giá cho Stage 2 & Stage 3 |
| **Lương SM & Shift Sup** | Repo ghi `SM 14–15,5 tr`, `Sup 10,8 tr` không nêu rõ nguồn | Rà lại tin tuyển dụng thật của Every Half: **Barista PT (`28–33k/h`)** và **FT (`6–10 tr`) + phúc lợi** là `[T1]`; còn **SM & Sup đều ghi "Thỏa thuận"** → là `[T2]`, định biên ca là `[T3]` | Gắn nhãn riêng từng dòng trong bảng lương Stage 3 |
| **Store EBIT tại `370 tr` Net** | V1 giả định lãi `+75,85 tr` (`20,5%`) | Với thuê + CAM `110,2 tr` (chưa VAT) và CapEx `1.431,0 tr`, tại `370 tr` Net thực chất chỉ đạt **`+17,2 tr` (`4,7%`)** | Chuyển sang tính ngược điểm hòa vốn ở Stage 3 |
