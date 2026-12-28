# Quỹ Lương Nhân Sự, BHXH Vùng I (2026), Phí Phục Vụ 2% & Cát-xê Nghệ Sĩ: CUR8 Saigon

**Ngày cập nhật:** 28/12/2026  
**Địa điểm:** 49 Phó Đức Chính, Phường Bến Thành *(trước sáp nhập phường 2025: P. Nguyễn Thái Bình)*, Quận 1, TP. Hồ Chí Minh (**Vùng I**)  
**Lịch mở cửa:** Thứ 3 – Chủ nhật (**nghỉ Thứ 2**) → **`~26 ngày mở cửa/tháng`**, **`4,3333 tuần/tháng`** (`52/12`)  
**Phạm vi:** Áp dụng toàn bộ điều chỉnh mới do người dùng chốt lên nền [`05-breakeven-and-labor-analysis.md`](./05-breakeven-and-labor-analysis.md), cập nhật lương tối thiểu Vùng I TP.HCM năm 2026, chuẩn hóa cách hạch toán **2% Service Charge**, và ước tính ngân sách **Live Band & DJ (~13 đêm/tháng)** từ lịch diễn thực tế của CUR8.

> **Tầng bằng chứng:**
> - **`[T1: Fact]`**: Lịch nhân sự T12/2026 (`05`), lịch diễn T4/T6/T7 trên Eventbrite/website/Reels (`00`, `01`, `data/reels-metadata.json`), chính sách *"Subject to VAT & service charge"* trên menu.
> - **`[T1: Legal]`**: Quy định pháp luật Việt Nam có hiệu lực năm 2026 (tra cứu qua `search_web` — xem Mục 5; chưa mở toàn văn PDF công báo).
> - **`[T2: Proxy]`**: Mặt bằng lương nhân sự Q.1 (`05`), bảng giá cát-xê DJ/Live Band TP.HCM 2025–2026 và thông tin đội hình nghệ sĩ qua `search_web`.
> - **`[T3: Assumption]`**: Ghi đè vận hành của người dùng (Barista `6,0M`, Trà My nghỉ bù, Khanh FT `8,5M`, PT `25k/h`, BHXH đóng trên lương tối thiểu vùng, không phụ cấp ăn/xe, chia 2% SC), giả định số giờ PT (`112h`), và hệ số điều chỉnh residency bar nhỏ cho nghệ sĩ.

---

## Tóm Tắt Bàn Giao Nhanh Cho `breakeven-model`

| Hạng mục chi phí nhân sự & nghệ sĩ | Mức / tháng (VNĐ) | tr VNĐ/tháng | Tầng / Trạng thái |
| :--- | :---: | :---: | :--- |
| **1. Lương Gross 9 Full-time** *(đã chốt Barista 6tr, Trà My nghỉ bù 8tr, Khanh FT 8,5tr)* | `93.500.000` | **`93,50`** | `[T2/T3]` *(giảm `1,50 tr` vs `05`-mới, `4,00 tr` vs `05`-cũ)* |
| **2. Lương Part-time** *(Gia Hân, Tâm · `112h` × `25.000 đ/h`; dải `80–144h`: `2,00–3,60 tr`)* | `2.800.000` | **`2,80`** | `[T3]` *(cảnh báo: thấp hơn sàn giờ Vùng I 2026 `25.500 đ/h`!)* |
| **3. Phụ cấp ăn & gửi xe** | `0` | **`0,00`** | `[T3]` *(người dùng chốt `0 đ`)* |
| **4. BHXH/BHYT/BHTN DN (`21,5%`) trên lương tối thiểu Vùng I 2026 (`5.310.000 × 9`)** | `10.274.850` | **`10,27`** | `[T1: Legal]` (`NĐ 293/2025/NĐ-CP`) |
| **5. KPCĐ DN (`2,0%`) trên `5.310.000 × 9` *(tách riêng)*** | `955.800` | **`0,96`** | `[T1: Legal]` (`Luật 50/2024`, `NĐ 105/2026`) |
| **Cộng Quỹ lương cố định `Base B` (`23,5%`, chưa T13)** | **`107.530.650`** | **`107,53`** | **Khuyến nghị `Base` sát luật (chưa thưởng Tết)** |
| *(Tham chiếu `Base A`: chỉ `21,5%`, chưa KPCĐ, chưa T13)* | *`106.574.850`* | *`106,57`* | *Nếu tách/bỏ KPCĐ* |
| **6. Trích trước lương tháng 13 *(tùy chọn, `1/12` lương gross thực nhận `93,50 tr`)*** | `7.791.667` | **`7,79`** | `[T3]` *(nếu cộng → **`Base D = 115,32 tr`**)* |
| **7. Cát-xê Live Band & DJ (~13 đêm/tháng = `4,3333 × 3`)** | `36,83 – 97,50 tr` | **`60,67`** *(Base)* | `[T2/T3]` *(Ultra-lean: `28,60` · Low: `36,83` · High: `97,50`)* |
| **Tổng Fixed Nhân sự + Nghệ sĩ (`Base B + Artist`)** | **`144,36 – 205,03 tr`** | **`168,20`** | *(Với `Base D + T13`: `152,16` / **`175,99`** / `212,82 tr`)* |
| **8. Chi phí biến đổi: Chia `2%` Service Charge cho nhân viên** | **`0`** hoặc **`+0,02 × Net Sales`** | Biến phí | **Tùy cách ghi nhận doanh thu (xem Mục 3 để tránh đếm trùng!)** |

*Mỗi ngày mở cửa (`26 ngày/tháng`), quỹ lương cố định `Base B` (`107,53 tr`) tương đương **`4,14 tr/ngày`**; cộng cát-xê nghệ sĩ `Base` (`60,67 tr`) lên **`6,47 tr/ngày`** (`6,77 tr/ngày` nếu cộng T13).*

---

## 1. Bảng Lương Cơ Bản & Điều Chỉnh Nhân Sự (`9 Full-time + 2 Part-time`)

### 1.1. Áp dụng đầy đủ điều chỉnh của người dùng trên nền file `05`

| # | Vị trí | Nhân sự | Ca làm việc (`05`) | Base `05` cũ | Base `05` mới | **Base chốt (`08b`)** | Ghi chú thay đổi & nguồn |
| :-: | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | **GM** | Song Uyên | `A`, T3–CN (`DO` T2) | `21,00` | `21,00` | **`21,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `18–26 tr`) |
| 2 | **Head Bar** | Phú | `A4/A6`, T3–CN | `15,00` | `15,00` | **`15,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `12–18 tr`) |
| 3 | **Barista (FT)** | Phạm Trung Quân | `M8` (`08:30–16:30`) | `8,50` | `6,00` | **`6,00`** | Chốt `6,0 tr` (cà phê không phải specialty) |
| 4 | **Bartender** | Tín / Ronnie | `A4` (`16:00–24:00`) | `11,00` | `11,00` | **`11,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `9–13 tr`) |
| 5 | **Bar – Service** | Hữu Toàn | `A4/A5/A6/M8` | `8,00` | `8,00` | **`8,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `7–9,5 tr`) |
| 6 | **Bar – Service** | Thế Anh | `A4/A5/A6/M8` | `8,00` | `8,00` | **`8,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `7–9,5 tr`) |
| 7 | **Bar – Service** | Trà My | `M8` + T6–T7 kéo dài | `9,50` | `9,50` | **`8,00`** | **Ghi đè mới:** áp dụng **nghỉ bù (comp-off)** cho giờ dư T6–T7 → gỡ `+1,50 tr` phụ cấp OT |
| 8 | **Bar – Cashier** | Nguyễn Thị Minh Ngọc | `A6` (T3–T6), `A4` (T7–CN) | `8,00` | `8,00` | **`8,00`** | Giữ nguyên từ `05` (`[T2: Proxy]` `7–9,5 tr`) |
| 9 | **Kitchen (FT)** | Khanh | `A4`, T3–CN | `8,50` | `8,50` | **`8,50`** | **Xác nhận Full-time** → giữ `8,50 tr` (gỡ ghi chú PT mâu thuẫn với transcript cũ) |
| — | **Cộng 9 FT (Gross)** | **9 người** | | `97,50` | `95,00` | **`93,50`** | **Đối soát:** `97,50 − 2,50 (Barista) − 1,50 (Trà My) = 93,50 tr` |
| 10–11 | **Part-time (`Cafe-service`)** | Gia Hân, Tâm | `M8`, `112h/tháng` *(14 ca × 8h)* | `3,36` *(30k/h)* | `3,36` *(30k/h)* | **`2,80`** *(25k/h)* | **Ghi đè mới:** `25.000 đ/giờ` × `112h` = `2.800.000 đ` |
| — | **Phụ cấp ăn & gửi xe** | 11 người | — | — | — | **`0,00`** | **Ghi đè mới:** không hỗ trợ tiền ăn, không gửi xe |
| — | **Cộng Gross thuần** | **11 người** | | `100,86` | `98,36` | **`96,30`** | `93.500.000 + 2.800.000 = 96.300.000 đ/tháng` |

### 1.2. Độ nhạy giờ làm Part-time (`25.000 đ/h`) & cảnh báo sàn lương giờ 2026

| Kịch bản giờ PT (tổng 2 bạn/tháng) | Tiền @ `25.000 đ/h` *(chốt)* | Sàn pháp lý 2026 @ `25.500 đ/h` | Chênh lệch compliance | Ảnh hưởng lên `Base B` (`23,5%`, chưa T13) | Ảnh hưởng lên `Base D` (`23,5%` + T13) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Low (`80h` = 10 ca)** | `2.000.000 đ` (`2,00 tr`) | `2.040.000 đ` (`2,04 tr`) | `+40.000 đ` | `106,73 tr` | `114,52 tr` |
| **Base (`112h` = 14 ca)** | **`2.800.000 đ` (`2,80 tr`)** | `2.856.000 đ` (`2,86 tr`) | **`+56.000 đ`** | **`107,53 tr`** | **`115,32 tr`** |
| **High (`144h` = 18 ca)** | `3.600.000 đ` (`3,60 tr`) | `3.672.000 đ` (`3,67 tr`) | `+72.000 đ` | `108,33 tr` | `116,12 tr` |

> **Cảnh báo tuân thủ #1 (Lương giờ PT):** Theo **Nghị định 293/2025/NĐ-CP** (hiệu lực `01/01/2026`), mức lương tối thiểu **giờ** tại Vùng I TP.HCM là **`25.500 đ/giờ`**. Đơn giá **`25.000 đ/giờ`** thấp hơn sàn pháp lý `500 đ/giờ`. Mô hình giữ `25.000 đ/giờ` đúng theo yêu cầu người dùng; nếu điều chỉnh lên đúng luật, chi phí chỉ tăng **`+40k` đến `+72k/tháng`** (không làm đổi kết luận hòa vốn).

---

## 2. BHXH/BHYT/BHTN, KPCĐ `2%` & Tùy Chọn Lương Tháng 13 (`2026`)

### 2.1. Mức lương tối thiểu Vùng I TP.HCM năm 2026 `[T1: Legal]`

- **Văn bản đang có hiệu lực (`2026`):** **Nghị định số 293/2025/NĐ-CP** ngày `10/11/2025`, hiệu lực từ **`01/01/2026`** *(thay thế Nghị định 74/2024/NĐ-CP)* (`search_web`: `chinhphu.vn`, `phapluat.gov.vn`, `luatvietnam.vn`, `vov.vn`, `ata-legal.com`):
  - **Vùng I (áp dụng Phường Bến Thành, TP.HCM):** **`5.310.000 đ/tháng`** (`+350.000 đ` so với mức cũ `4.960.000 đ` của NĐ 74/2024) và **`25.500 đ/giờ`**.
- **Kinh phí công đoàn (`KPCĐ 2%`):** Theo **Luật Công đoàn số 50/2024/QH15** (hiệu lực `01/07/2025`) và **Nghị định số 105/2026/NĐ-CP** (ban hành `31/03/2026`, hiệu lực **`16/05/2026`**, thay thế NĐ 191/2013/NĐ-CP): doanh nghiệp có lao động thuộc diện đóng BHXH bắt buộc **vẫn phải đóng `2%` KPCĐ ngay cả khi chưa thành lập công đoàn cơ sở** (`search_web`: `chinhphu.vn`, `hue.gov.vn`, `thuvienphapluat.vn`, `ketoanthienung.net`, `tckn.vn`).

### 2.2. Chi tiết khoản đóng phía doanh nghiệp (`9 FT × 5.310.000 = 47.790.000 đ/tháng`)

| Khoản trích nộp bắt buộc | Tỷ lệ DN | Số tiền / người FT (VNĐ) | **Tổng 9 FT / tháng (VNĐ)** | tr VNĐ/tháng | Ghi chú kế toán |
| :--- | :---: | :---: | :---: | :---: | :--- |
| BHXH — Quỹ Hưu trí, Tử tuất | `14,0%` | `743.400` | `6.690.600` | `6,69` | Phần DN chịu |
| BHXH — Quỹ Ốm đau, Thai sản | `3,0%` | `159.300` | `1.433.700` | `1,43` | Phần DN chịu |
| BHXH — Quỹ TNLĐ, BNN | `0,5%` | `26.550` | `238.950` | `0,24` | Phần DN chịu |
| BHYT | `3,0%` | `159.300` | `1.433.700` | `1,43` | Phần DN chịu |
| BHTN | `1,0%` | `53.100` | `477.900` | `0,48` | Phần DN chịu |
| **Cộng BHXH/BHYT/BHTN (DN)** | **`21,5%`** | **`1.141.650`** | **`10.274.850`** | **`10,27`** | Chi phí DN bắt buộc |
| **Kinh phí công đoàn (KPCĐ — tách riêng)** | **`2,0%`** | **`106.200`** | **`955.800`** | **`0,96`** | Bắt buộc kể cả chưa có CĐCS |
| **Tổng cộng DN (`21,5% + 2,0%`)** | **`23,5%`** | **`1.247.850`** | **`11.230.650`** | **`11,23`** | Ghi nhận vào P&L |
| *Tham chiếu: phần NLĐ đóng (KHÔNG cộng vào chi phí DN)* | *`10,5%`* | *`557.550`* | *`5.017.950`* | *`5,02`* | *Khấu trừ từ lương gross `93,50 tr` (8% BHXH + 1,5% BHYT + 1% BHTN)* |

### 2.3. So sánh nền đóng BHXH (NĐ 293/2025 vs `+7%` qua đào tạo vs NĐ 74/2024 cũ)

| Căn cứ đóng (9 FT) | Mức nền / người | Quỹ đóng × 9 | `21,5%` (VNĐ) | `2,0%` KPCĐ (VNĐ) | **`23,5%` (VNĐ)** |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Vùng I 2026 *(Base — NĐ 293/2025)*** | **`5.310.000`** | **`47.790.000`** | **`10.274.850`** | **`955.800`** | **`11.230.650`** |
| **Vùng I 2026 `+7%` qua đào tạo *(cảnh báo)*** | `5.681.700` | `51.135.300` | `10.994.090` | `1.022.706` | `12.016.796` |
| *Vùng I cũ 2024 (NĐ 74/2024 — hết hiệu lực)* | *`4.960.000`* | *`44.640.000`* | *`9.597.600`* | *`892.800`* | *`10.490.400`* |

> **Cảnh báo tuân thủ #2 (Khoản `+7%` & rủi ro truy thu):** NĐ 293/2025 tiếp tục duy trì các thỏa thuận cũ có lợi hơn về việc trả cao hơn ít nhất `7%` cho lao động qua đào tạo nghề (`5.681.700 đ/tháng` → chênh thêm `+786.146 đ/tháng` tại mức `23,5%`). Ngoài ra, theo Luật BHXH, căn cứ đóng đúng luật phải là tiền lương theo công việc/chức danh trên HĐLĐ (không thấp hơn sàn vùng), nên đóng trên sàn tối thiểu vùng `5,31 tr` phản ánh **thực tế vận hành nhiều quán bar độc lập** nhưng có **rủi ro truy thu khi thanh tra BHXH**.

### 2.4. Tổng hợp quỹ lương nhân sự (`Base A / B / C / D` vs chuẩn `AGENTS.md`)

- **Lương tháng 13 (`1/12 = 8,3333%` tách riêng làm tùy chọn):**
  - Tính trên **lương gross thực nhận (`93,50 tr`)**: `93.500.000 ÷ 12 =` **`7.791.667 đ/tháng`** (`7,79 tr`; dùng đúng `8,33%` là `7.788.550 đ`).
  - *(Tham chiếu nếu doanh nghiệp chỉ thưởng T13 trên lương cơ bản HĐLĐ `47,79 tr`: `3.982.500 đ/tháng` = `3,98 tr`.)*

| Phương án quỹ lương (PT Base `112h = 2,80 tr`, ăn/xe = `0`) | FT Loaded (tr) | Hệ số FT / Gross `93,50 tr` | **Tổng Quỹ Lương gồm PT (VNĐ)** | tr VNĐ/tháng | Dùng khi nào |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Chỉ lương Gross (không BHXH/KPCĐ/T13) | `93,50` | `1,000×` | `96.300.000` | `96,30` | Chỉ để đối chiếu dòng lương mặt |
| **`Base A`:** Vùng I `21,5%` *(không KPCĐ, không T13)* | `103,77` | `1,110×` | `106.574.850` | `106,57` | Nếu tách riêng/chưa tính KPCĐ |
| **`Base B`:** Vùng I `23,5%` *(gồm `2%` KPCĐ, không T13)* | **`104,73`** | **`1,120×`** | **`107.530.650`** | **`107,53`** | **Khuyến nghị Base vận hành đúng luật 2026** |
| **`Base C`:** Vùng I `21,5%` + T13 (`1/12` gross thực) | `111,57` | `1,193×` | `114.366.517` | `114,37` | Có thưởng Tết, chưa KPCĐ |
| **`Base D`:** Vùng I `23,5%` + T13 (`1/12` gross thực) | **`112,52`** | **`1,203×`** | **`115.322.317`** | **`115,32`** | **Khuyến nghị Conservative có thưởng Tết** |
| *Tham chiếu `AGENTS.md`: Full-gross `21,5%` + T13 (`1/12`)* | *`121,39`* | *`1,298×`* | *`124.194.167`* | *`124,19`* | *Chuẩn `~1,30×` (`HG-04` ≥ `1,25×`)* |
| *Full statutory: Full-gross `23,5%` + T13 (`1/12`)* | *`123,26`* | *`1,318×`* | *`126.064.167`* | *`126,06`* | *Kịch bản tuân thủ tuyệt đối 100%* |

*(Ghi chú đối soát `AGENTS.md`: hệ số Loaded của `Base B` là `1,120×` và `Base D` là `1,203×` do **người dùng chủ động ghi đè** sang đóng BHXH trên lương tối thiểu vùng I thay vì trên toàn bộ lương thực nhận. Chênh lệch so với chuẩn `AGENTS.md` `~1,30×` là **`16,66 tr/tháng`** ở `Base B` và **`8,87 tr/tháng`** ở `Base D` — đã công khai minh bạch để `breakeven-model` ghi nhận rõ rủi ro thanh tra/thưởng Tết.)*

---

## 3. Quy Tắc Hạch Toán `2%` Service Charge Chia Cho Nhân Viên

Menu chính thức của CUR8 ghi: **`"Subject to VAT & service charge"`** (`[T1: Fact]`), nhưng **chưa có bill nhiệt thực tế** để khóa tỷ lệ SC tổng (`5%` hay `2%`?) và cách cài đặt trên MISA CukCuk. Với chỉ dẫn **"Chia 2% service charge cho nhân viên"**, cơ chế P&L chuẩn như sau (tham chiếu thông lệ kế toán F&B Việt Nam qua `search_web`: `careerlink.vn`, `webketoan.com`, `ai-hay.vn`, `thanhcongvietdanang.edu.vn`):

### 3.1. Phân biệt rõ 2 cách hạch toán để KHÔNG đếm trùng (`Double-Counting`)

| Tình huống hóa đơn & ghi nhận doanh thu | Bản chất kế toán (VN) | Công thức chi phí biến đổi cho `breakeven-model` *(theo `Menu Net Sales = NS`)* | Ảnh hưởng lên biên đóng góp (`CM%`) |
| :--- | :--- | :---: | :---: |
| **Trường hợp 1 (Thu hộ/chi hộ — ngoài doanh thu):** Khách trả `NS × (1 + SC%) × (1 + VAT%)`. `SC%` hạch toán **`TK 3388`** (phải trả), không đưa vào `TK 5113`. Phần `2% × NS` chuyển hết sang `TK 334` trả nhân viên. | Pass-through *(lưu ý: SC trên bill vẫn phải chịu VAT đầu ra!)* | **`+0,00 × NS`** (`0%` chi phí trên P&L) | **`0,0%`** *(vì cả thu và chi `2%` đều nằm ngoài P&L! Nếu bill thu `5% SC` và quán giữ lại `3%`, phần `3%` là thu nhập khác/bù đổ vỡ chỉ ghi nhận khi có bill kiểm chứng)* |
| **Trường hợp 2 (Gộp vào doanh thu `TK 5113` HOẶC trích `2%` từ giá bán menu):** Nếu doanh thu trên P&L **đã cộng gồm SC**, hoặc chủ quán cam kết trích `2% × NS` từ chính tiền bán hàng (không cộng thêm trên bill). | Chi phí nhân sự biến đổi (`Variable Labor`) | **`+0,02 × NS`** *(tương đương `1,905%` trên tổng doanh thu `1,05 × NS`, hoặc `1,961%` trên `1,02 × NS`)* | **`−2,0%`** *(vd. CM giảm từ `75%` xuống `73%`)* |

### 3.2. Minh họa tiền mặt thực chi (`2% × Menu Net Sales`) & lưu ý thuế
- Tại `NS = 350 tr`: `2%` = **`7,00 tr/tháng`** (~`636k/người` nếu chia đều 11 người).
- Tại `NS = 450 tr`: `2%` = **`9,00 tr/tháng`** (~`818k/người`).
- Tại `NS = 550 tr`: `2%` = **`11,00 tr/tháng`** (~`1,00 tr/người`).
- Tại `NS = 650 tr`: `2%` = **`13,00 tr/tháng`** (~`1,18 tr/người`).
- **Lưu ý thuế TNCN & BHXH:** Tiền Service Charge chia cho nhân viên là thu nhập chịu thuế TNCN (cộng vào thu nhập lũy tiến khi quyết toán) và cần có **Quy chế phân phối phí dịch vụ** rõ ràng trong hợp đồng/nội quy để tách khỏi tiền lương cố định tính đóng BHXH.
- **Khuyến nghị cho `breakeven-model`:** Vì mô hình hiện tính `Net Sales` = giá menu chưa VAT/SC, mặc định áp **`+0%` (Case 1 — pass-through `TK 3388`)**, và **hiển thị thêm 1 dòng độ nhạy `+2,0% × NS` (Case 2)** đề phòng trường hợp doanh thu báo cáo đã gộp SC hoặc quán lấy `2%` từ giá menu.

---

## 4. Nghiên Cứu Cát-xê Live Band & DJ Tại TP.HCM (Lineup Thực Tế Của CUR8)

### 4.1. Kiểm tra công khai danh sách 13 nghệ sĩ / ban nhạc từng diễn tại CUR8

> **Xác nhận minh bạch:** Đã tìm kiếm toàn bộ 13 cái tên từ [`00-business-model-and-sources.md`](./00-business-model-and-sources.md) và [`01-customer-segment-and-reels-analysis.md`](./01-customer-segment-and-reels-analysis.md): **`0 / 13` nghệ sĩ có bảng giá cát-xê công khai trên internet.** Mọi đơn giá dưới đây là **`[T2: Proxy]`** (mặt bằng thị trường bar/lounge/underground TP.HCM 2025–2026) kết hợp **`[T3: Assumption]`** (chiết khấu mô hình residency hàng tuần tại phòng nhỏ 30 ngồi / 50 đứng).

| Đêm diễn (`00` `[T1: Fact]`) | Nghệ sĩ từng diễn tại CUR8 | Quy mô / Hồ sơ nghệ sĩ (từ `00`/`01` + `search_web`) | Dạng booking |
| :--- | :--- | :--- | :--- |
| **Thứ 4 — Live Music Wednesdays** *(21:00–23:00, Free Entry, không min spend)* | **Stun Band** | **6 thành viên** (*"sáu cá tính âm nhạc"*, Pop-Funk / Neo-Soul / R&B; diễn tại Saxn'Art Club, CỘI, CUR8 — `saxnartclub.com`, `saigonredcarpet.com`, YouTube `@CUR8-SGN`) | Band `4–6` người *(có sẵn bộ trống & PA nhà)* |
| | **Cá Trê Band** | Collective Jazz / Soul / Fusion có **đội hình xoay vòng 4–8 nghệ sĩ** (keys Song Như, alto sax Triều Vỹ, drums Minh Đức, bass, guitar, vocals, percussion; diễn tại Saxn'Art, CỘI, CUR8 — `banditapple.com`, `insaigon.app`) | Band `4–6` người *(rút gọn tùy sân khấu)* |
| **Thứ 6 — Hip Hop Night** *(22:00–01:00, No cover, min spend `350k`)* | **Danny & V-South** | Duo B2B Hip-Hop/R&B (Reel 3 `21/08/2026`); V-South là DJ open-format/hip-hop quen mặt tại PAPI Residence, LaiLa Club, CUR8 (`youtube.com`) | **Duo (2 DJ)** |
| | **Duy Ngo & Manggo** | Duo B2B (Eventbrite); Duy Ngo là selector funky/underground quen tại Bông Kia Sên, Sài Gòn (`youtube.com`) | **Duo (2 DJ)** |
| | **HueMeo** | Nữ DJ open-format/electronic năng lượng cao (Reel 4 `28/08/2026`; từng diễn Before Hours SGN, ONE7 Cafe, 29th Floor Radio) | **Solo (1 DJ)** |
| **Thứ 7 — House Night** *(22:00–01:00, No cover, min spend `350k`)* | **DJ Waai** | Selector kỳ cựu & phụ trách chương trình nhạc tại CỘI Saigon; chuyên vinyl funk/soul/disco/house/UKG; đánh **Open to Close NYE `31/12`** tại CUR8 (`ra.co`, `thedotmagazine.com`, Eventbrite) | Solo / Resident trụ cột |
| | **Motosoda** | Underground DJ house/minimal trên Resident Advisor (`8386 Takeover`, Bar Commune, The Villa Project — `ra.co`) | Duo B2B *(cùng Waai, Reel 7)* |
| | **Tùng Tím** *(Tùng Đỗ)* | Tiên phong techno VN, đồng sáng lập `techno.vn`, có hồ sơ **RA**, guest mix **Mixmag Asia Radio**, từng gắn với Haustek Agency, Savage, The Observatory (`ra.co`, `mixmag.asia`) | **Solo headliner / guest** *(phân khúc cao hơn)* |
| | **Kisu** | Vinyl/crate-digging selector tại CUR8 (Reel 6 `06/09/2026`) | Solo / B2B |
| | **Paully & Omar** | Duo House Night (Eventbrite); Omar (Omar El Gendy) có lịch sử diễn underground/house tại Sài Gòn (`ra.co`) | **Duo (2 DJ)** |

### 4.2. Mặt bằng giá cát-xê TP.HCM (`2025–2026`) `[T2: Proxy]`

| Loại hình | Dải giá thị trường (VNĐ / show `1,5–3h`) | Nguồn `search_web` *(chưa mở trực tiếp HTTP)* |
| :--- | :---: | :--- |
| **DJ mới / underground bar nhỏ (shift thường)** | `0,5 – 3,0 tr / ca` *(DJ mới `1,5–3,0 tr`)* | `museinc.com.vn` (`500k–3M`), `sound1.vn` (`1,5–3,0M`), `ai-hay.vn` (`1,0–3,0M` mid-tier D1) |
| **DJ chuyên nghiệp / nữ DJ / lounge cafe 2–3h** | `3,0 – 7,0 tr / show` *(nữ hot `4–8 tr`)* | `sound1.vn` (`3,5–7,0M`), `museinc.com.vn` (`3,0–6,0M`) |
| **DJ guest / top name / lễ Tết** | `10,0 – 20,0+ tr / show` *(tăng `20–50%` dịp lễ)* | `sound1.vn`, `phamgiamedia.vn` |
| **DJ freelance quốc tế (theo giờ)** | `50 – 150 USD / giờ` (`~1,3–3,9 tr/h`) | `cueup.io` |
| **Live Band 2–3 thành viên (acoustic/nhỏ)** | `3,0 – 6,5 tr / show` | `bandnhacacoustic.com`, `passionwave.vn`, `khatvongmusic.vn` |
| **Live Band 4–5 thành viên (bar/lounge thường)** | `5,0 – 8,0 tr / show` | `nilband.site`, `bandnhacacoustic.com` (`4–10M+` cho 4–6 pc) |
| **Live Band 4–6 thành viên (jazz/funk/fusion chuyên nghiệp)** | `8,0 – 15,0+ tr / show` *(sự kiện lớn `18–30 tr`)* | `passionwave.vn`, `khatvongmusic.vn`, `bandnhacacoustic.com` |

*Lợi thế sẵn có tại CUR8 (`[T1: Fact]`):* Quán **đã sở hữu bộ trống, dàn JBL 4344 / Altec A7, McIntosh MC2300, Yamaha PC2002M, CDJ 2000/3000, Technics SL-1200MK5**, nên **không phải cộng phụ phí thuê thiết bị** (`800k–1,5M` bàn DJ hay `1,5–3,0M` PA/monitor ngoài theo `catstudio.com.vn` / `passionwave.vn`).

### 4.3. Ngân sách nghệ sĩ hàng tháng (`Low / Base / High` — `4,3333 tuần = 13 đêm/tháng`)

| Kịch bản | Thứ 4: Live Band *(đêm)* | Thứ 6: Hip-Hop DJ *(đêm)* | Thứ 7: House DJ *(đêm)* | Tổng / tuần | **Tháng `13 đêm` (`52/12`)** | *Tháng `12 đêm` (4×3)* | *Tháng `14 đêm` (5W+5F+4S)* | Trung bình / đêm |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| *Ultra-lean / Community (đổi bar-tab & truyền thông)* | `2,80 tr` | `1,80 tr` | `2,00 tr` | `6,60 tr` | *`28,60 tr`* | *`26,40 tr`* | *`31,00 tr`* | *`2,20 tr`* |
| **Low** *(band gọn 3–4 pc / cộng đồng ~700–875k/ng; DJ solo/trẻ chia bill)* | **`3,50 tr`** | **`2,50 tr`** | **`2,50 tr`** | `8,50 tr` | **`36,83 tr`** | `34,00 tr` | `40,00 tr` | `2,83 tr` |
| **Base** *(band 4–6 pc residency ~900k–1,2M/ng; T6/T7 mix duo & solo)* | **`5,50 tr`** | **`4,00 tr`** | **`4,50 tr`** | `14,00 tr` | **`60,67 tr`** | `56,00 tr` | `65,50 tr` | `4,67 tr` |
| **High** *(full 6-pc pro; guest headliner kiểu Tùng Tím + support)* | **`8,50 tr`** | **`6,50 tr`** | **`7,50 tr`** | `22,50 tr` | **`97,50 tr`** | `90,00 tr` | `105,00 tr` | `7,50 tr` |

*Chi tiết cấu phần từng đêm ở kịch bản **`Base` (`60,67 tr/tháng`)**:*
- **Thứ 4 (`5,50 × 4,3333 = 23,83 tr/tháng`):** Phù hợp mức bar residency `5–6 tr/đêm` cho đội hình 4–6 người (Stun Band / Cá Trê Band), đã chiết khấu so với show sự kiện đơn lẻ (`10–15 tr`).
- **Thứ 6 (`4,00 × 4,3333 = 17,33 tr/tháng`):** Hầu hết lịch T6 là **duo 2 DJ** (Danny & V-South, Duy Ngo & Manggo → `~2,0 tr/DJ`) xen kẽ **solo** (HueMeo → `~3,5–4,0 tr`).
- **Thứ 7 (`4,50 × 4,3333 = 19,50 tr/tháng`):** Có thêm các tên tuổi RA/Mixmag (Tùng Tím, DJ Waai, Motosoda, Omar) xen kẽ duo/resident → cao hơn T6 khoảng `+0,5 tr/đêm`.

### 4.4. Các khoản phụ ẩn quanh nghệ sĩ cần lưu ý (KHÔNG cộng trùng)
1. **Thuế TNCN khấu trừ tại nguồn `10%` (`Thông tư 111/2013/TT-BTC`):** Áp dụng với cá nhân cư trú ký hợp đồng vãng lai/biểu diễn **`≥ 2.000.000 đ/lần`**. Nếu nghệ sĩ yêu cầu nhận **NET** đúng giá thỏa thuận, chi phí thực tế bị *gross-up* `÷ 0,9` (`+11,1%`): riêng mức `Base 60,67 tr` sẽ tăng lên **`67,41 tr/tháng` (`+6,74 tr`)**. *(Lưu ý: hợp đồng biểu diễn khoán việc không phát sinh BHXH.)*
2. **Đồ uống miễn phí cho nghệ sĩ (*hospitality rider / bar tab*):** Thông lệ Sài Gòn `2–3` đồ uống/nghệ sĩ (~`10–20` ly/đêm event ≈ `0,5–1,5 tr` giá vốn COGS/tháng) → hạch toán bên hao hụt/COGS hoặc MKT, **không cộng trùng** vào cát-xê tiền mặt.
3. **Sự kiện lễ lớn (vd. `NYE 31/12/2026` DJ Waai Open-to-Close `4h`):** Thường phụ thu `+20%–50%` (`~10–15 tr/năm` phần chênh lễ lớn ≈ **`+0,8–1,25 tr/tháng`** nếu trích trước cả năm).
4. **Nhận định tỷ trọng trên doanh thu:**
   - Tại `NS = 350 tr/tháng`: `Low = 10,5%` · **`Base = 17,3%`** · `High = 27,9%`.
   - Tại `NS = 450 tr/tháng`: `Low = 8,2%` · **`Base = 13,5%`** · `High = 21,7%`.
   - Tại `NS = 550 tr/tháng`: `Low = 6,7%` · **`Base = 11,0%`** · `High = 17,7%`.
   - Tại `NS = 650 tr/tháng`: `Low = 5,7%` · **`Base = 9,3%`** · `High = 15,0%`.
   → Ở quy mô `30 ngồi / 50 đứng`, **ngân sách lập trình âm nhạc (`36,8–60,7 tr/tháng`) đang gấp `1,8×–3,0×` ngân sách Marketing (`20 tr/tháng`)**. Riêng tối Thứ 4 (Free Entry, **không minimum spend**), `5,5 tr` cát-xê đòi hỏi bán thêm **`~7–9 tr` doanh thu ròng** *(với CM ~65–75%)* mới tự hòa vốn chi phí ban nhạc!

---

## 5. Tổng Hợp Ma Trận Cố Định Nhân Sự + Nghệ Sĩ (Chưa Gồm `2%` SC)

| Cấu hình quỹ lương cố định (9 FT + PT `112h`) | + Artist **Low** (`36,83 tr`) | + Artist **Base** (`60,67 tr`) | + Artist **High** (`97,50 tr`) |
| :--- | :---: | :---: | :---: |
| **`Base A`** (`106,57 tr`: `21,5%`, chưa KPCĐ, chưa T13) | `143,41 tr` | `167,24 tr` | `204,07 tr` |
| **`Base B`** (`107,53 tr`: `23,5%` gồm KPCĐ, chưa T13) | **`144,36 tr`** | **`168,20 tr`** | **`205,03 tr`** |
| **`Base D`** (`115,32 tr`: `23,5%` + T13 `1/12` gross) | `152,16 tr` | `175,99 tr` | `212,82 tr` |

*(Ghi chú: Đã tách biệt hoàn toàn khỏi OpEx/POS/MKT `101,10+ tr` của `opex-admin`, CapEx/D&A của `capex-hifi`, và COGS/Promos của `cogs-promos` để không có bất kỳ khoản đếm trùng nào.)*

---

## 6. Danh Mục Nguồn Dẫn Chứng

### Nguồn trực tiếp có sẵn trong kho (`[T1: Fact]`)
- [`00-business-model-and-sources.md`](./00-business-model-and-sources.md) · [`01-customer-segment-and-reels-analysis.md`](./01-customer-segment-and-reels-analysis.md) · [`05-breakeven-and-labor-analysis.md`](./05-breakeven-and-labor-analysis.md) · [`data/reels-metadata.json`](./data/reels-metadata.json)
- Eventbrite CUR8: [Live Music Wednesdays](https://www.eventbrite.co.uk/e/live-music-wednesdays-at-cur8-free-entry-tickets-2003546799411) · [Hip Hop Night (Fri)](https://www.eventbrite.co.uk/e/hip-hop-night-at-cur8-no-cover-tickets-2003547172527) · [House Night (Sat)](https://www.eventbrite.co.uk/e/house-night-at-cur8-no-cover-tickets-2003547746243) · [NYE 31/12](https://www.eventbrite.co.uk/e/new-years-eve-dj-waai-open-to-close-at-cur8-free-entry-tickets-2007899228644)
- Facebook Reels CUR8: [Reel 3 Danny & V-South](https://www.facebook.com/reel/2065114031043846) · [Reel 4 HueMeo](https://www.facebook.com/reel/2525018054575462) · [Reel 5 Tùng Tím](https://www.facebook.com/reel/1747248119877737) · [Reel 6 Kisu](https://www.facebook.com/reel/2104953056767904) · [Reel 7 DJ Waai & Motosoda](https://www.facebook.com/reel/1036520786082654) · [YouTube @CUR8-SGN](https://www.youtube.com/@CUR8-SGN)

### Nguồn tra cứu `search_web` ngày 28/12/2026 *(chưa mở kiểm chứng trực tiếp HTTP)*
- **Pháp luật lao động, BHXH & KPCĐ 2026 (`[T1: Legal]` qua snippet):** `chinhphu.vn`, `phapluat.gov.vn`, `luatvietnam.vn`, `vov.vn`, `ata-legal.com` (*Nghị định 293/2025/NĐ-CP* ngày `10/11/2025`, hiệu lực `01/01/2026`, thay thế *NĐ 74/2024/NĐ-CP*); `ketoanthienung.net`, `safebooks.vn`, `ts24.com.vn` (tỷ lệ BHXH/BHYT/BHTN DN `21,5%`, NLĐ `10,5%`); `hue.gov.vn`, `thuvienphapluat.vn`, `tckn.vn`, `luatsucong.vn`, `viet-partners.com` (*Luật Công đoàn 50/2024/QH15* & *Nghị định 105/2026/NĐ-CP* ngày `31/03/2026`, hiệu lực `16/05/2026`, KPCĐ `2%`).
- **Hạch toán Service Charge F&B VN (`[T2: Proxy]` qua snippet):** `careerlink.vn`, `webketoan.com`, `thanhcongvietdanang.edu.vn`, `ai-hay.vn`.
- **Cát-xê DJ & Live Band TP.HCM (`[T2: Proxy]` qua snippet):** `sound1.vn`, `museinc.com.vn`, `ai-hay.vn`, `cueup.io`, `catstudio.com.vn`, `phamgiamedia.vn`, `bandnhacacoustic.com`, `passionwave.vn`, `khatvongmusic.vn`, `nilband.site`.
- **Hồ sơ nghệ sĩ CUR8 (`[T2: Proxy]` qua snippet):** `saxnartclub.com` (Stun Band 6 thành viên, Cá Trê Band), `banditapple.com` & `insaigon.app` (đội hình Cá Trê Band), `saigonredcarpet.com` (Stun Band, DJ Waai, Motosoda), `ra.co` (DJ Waai, Motosoda, Tùng Tím, Omar El Gendy), `mixmag.asia` (Tùng Tím / Haustek Agency), `thedotmagazine.com` (DJ Waai, Tùng Tím).
