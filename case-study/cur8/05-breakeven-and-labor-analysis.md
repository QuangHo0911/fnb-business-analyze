# Phân Tích Chi Phí Cố Định, Quỹ Lương & Ngưỡng Hòa Vốn: CUR8 Saigon

**Ngày tổng hợp:** 28/12/2026  
**Phạm vi:** Tổng hợp các giả định chi phí cố định người dùng cung cấp, ước tính quỹ lương từ lịch làm việc tháng 12/2026 (`1/12–30/12/2026`, ảnh đính kèm trong phiên nghiên cứu), điều chỉnh Barista FT về `6,0 tr`, và tính toán các ngưỡng doanh thu thuần (Net Sales, chưa VAT/SC) theo 26 ngày mở cửa/tháng (CUR8 đóng cửa Thứ 2).

> **Tầng bằng chứng:**
> - **`[T1: Fact]`**: Giờ mở cửa (`Tue–Sun`, nghỉ Thứ 2), số lượng & vị trí nhân sự từ lịch làm việc T12/2026.
> - **`[T2: Proxy]`**: Lương thị trường F&B Quận 1 (2025–2026) từ snippet tuyển dụng; chuẩn đồ uống/đồ ăn tham chiếu từ [`knowledge/fnb-business-finance/`](../../knowledge/fnb-business-finance/_evidence/fnb-finance-261217/sources/useforcs-prime-cost.txt).
> - **`[T3: Assumption]`**: Chi phí cố định do người dùng cung cấp, hệ số Loaded Labor `1,30×`, giả định `COGS = 25%` tạm thời *(sẽ thay thế bằng mô hình bottom-up theo recipe trong bước tiếp theo)*.

---

## 1. Tổng Hợp Chi Phí Cố Định Ngoài Lương (`[T3: Assumption]`)

| Khoản mục | Tiền / tháng (tr VNĐ) | Phân loại | Ghi chú |
| :--- | :---: | :---: | :--- |
| Tiền mặt bằng | `75,00` | Tiền mặt (Cash) | Thấp hơn/tiệm cận tin đăng mặt tiền Phó Đức Chính `65–100 tr` trong [`03-online-field-research-and-gaps.md`](./03-online-field-research-and-gaps.md) |
| Điện | `5,00` | Tiền mặt (Cash) | — |
| Nước | `0,50` | Tiền mặt (Cash) | — |
| Rác | `0,20` | Tiền mặt (Cash) | — |
| Mạng (Internet) | `0,40` | Tiền mặt (Cash) | — |
| Marketing (MKT) | `20,00` | Tiền mặt (Cash) | — |
| **Cộng chi tiền mặt ngoài lương** | **`101,10`** | **Dùng tính EBITDA** | Tiền mặt phải rút trả mỗi tháng |
| Khấu hao CapEx (`2.000 tr ÷ 36 tháng`) | `55,56` | Phi tiền mặt (D&A) | Theo hợp đồng thuê 3 năm (36 tháng) |
| **Tổng Fixed Cost ngoài lương** | **`156,66`** | **Dùng tính EBIT** | Đủ khấu hao để thu hồi 2 tỷ sau 36 tháng (`156,6556 tr`) |

### Các khoản vận hành có thể đang **thiếu** trong `156,66 tr`
- Cát-xê **Live Band (Thứ 4)** và **DJ (Thứ 6, Thứ 7)** (~12–13 đêm/tháng).
- Đá viên giao ngoài, vật tư tiêu hao, sửa chữa hệ thống Hi-Fi/máy pha, phần mềm POS, phí quẹt thẻ (~1,5–2% DT), kế toán/giấy phép.
- Thuế TNDN và giảm trừ doanh thu (`Happy Hour 17:00`, `Game Hour 20:00–22:00 mua 2 tặng 1` nếu áp dụng).

---

## 2. Quỹ Lương Nhân Sự (`9 Full-time + 2 Part-time`)

### 2.1. Tình trạng tin tuyển dụng công khai
Đã tìm kiếm trên web, Instagram (`@cur8.sgn`), Facebook, TopCV, VietnamWorks, Hoteljob, Indeed, Glints, CareerViet, JobsGo: **CUR8 Saigon có `0` tin tuyển dụng công khai kèm mức lương.**

### 2.2. Bóc tách từ ảnh lịch `1/12/2026 – 30/12/2026` & cơ sở suy luận lương

| Vị trí (theo ảnh lịch) | Nhân sự | Ghi chú ca | Dải `[T2: Proxy]` *(tr/tháng)* | Base *(cũ)* | Base *(mới — chốt Barista 6tr)* | Cơ sở suy luận & nguồn |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **GM** | Song Uyên (1) | `A`, T3–CN (`DO` T2) | `18,0 – 26,0` | `21,0` | **`21,0`** | Hạ từ dải GM club/chuỗi lớn `25–45 tr` (`hoteljob.vn`) về mức Bar Manager/GM quán độc lập 11 người (`18–30 tr`, `validator.vn` / `hoteljob.vn`) |
| **Head Bar** | Phú (1) | `A4/A6`, T3–CN | `12,0 – 18,0` | `15,0` | **`15,0`** | Điểm giữa dải Head Bar/Supervisor Q.1 (`careerlink.vn`, `indeed.com`) |
| **Barista (FT)** | Phạm Trung Quân (1) | `M8` (08:30–16:30) | `6,0 – 10,0` | `8,5` | **`6,0`** | **Người dùng chốt `6,0 tr`** vì cà phê CUR8 không phải specialty (`joboko.com`, `viecoday.com`: `6–10 tr`) |
| **Bartender** | Tín / Ronnie (1) | `A4` (16:00–24:00) | `9,0 – 13,0` | `11,0` | **`11,0`** | Cocktail bar Q.1 (`hoteljob.vn`, `indeed.com`: `10–13 tr`; file `03`: `8–12 tr`) |
| **Bar – Service** | Hữu Toàn, Thế Anh (2) | `A4/A5/A6/M8` | `7,0 – 9,5`/người | `16,0` | **`16,0`** | Lương cứng phục vụ lounge/bar tầm trung (`viecoday.com`: `7–10 tr`; file `03`: `6–8,5 tr`) |
| **Bar – Service (ca gãy)** | Trà My (1) | `M8` + T6–T7 chạy 11–12h/ngày | `8,0 – 11,5` | `9,5` | **`9,5`** | Nền `8,0 tr` + nội suy `+1,5 tr` OT/ca gãy (~13–17h dư trong nửa tháng đầu thấy trên ảnh) |
| **Bar – Cashier** | Nguyễn Thị Minh Ngọc (1) | `A6` (T3–T6), `A4` (T7–CN) | `7,0 – 9,5` | `8,0` | **`8,0`** | Thu ngân bar/lounge vừa & nhỏ (`7–9 tr`, snippet tuyển dụng Q.1) |
| **Kitchen** | Khanh (1) | `A4`, T3–CN | `7,0 – 10,0` | `8,5` | **`8,5`** | Phụ bếp/commis bar Q.1 (`7–10 tr`). *Lưu ý sai lệch: transcript nội bộ ở file `03` nói bếp làm part-time, nhưng ảnh lịch T12 xếp Khanh làm đều T3–CN như FT.* |
| **Cộng 9 Full-time (gross)** | **9** | | `82,0 – 117,0` *(cũ)* | `97,50` | **`95,00`** | |
| **Loaded Labor (`1,30×`)** | — | `21,5%` BHXH DN + `8,33%` lương T13 | `106,6 – 152,1` *(cũ)* | `126,75` | **`123,50`** | Theo quy ước `AGENTS.md` *(chưa cộng riêng `2% KPCĐ`, tiền ăn/xe, tip/SC)* |
| **Part-time (`Cafe-service`)** | Gia Hân, Tâm (2) | Ca `M8`, ngoại suy `14 ca × 8h = 112h/tháng` × `30k/h` | `2,24 – 5,04` *(80–144h, 28–35k/h)* | `3,36` | **`3,36`** | Trong 16 ngày đầu: Tâm 5 ca `M8`, Gia Hân 0–1 ca; file `03`: PT `27–35k/h` |
| **Tổng quỹ lương (Loaded)** | **11** | | `108,8 – 157,1` *(cũ)* | **`130,11`** | **`126,86`** | **Chỉ gross (chưa BHXH/T13):** cũ `100,86` → mới **`98,36 tr`** |

*Giới hạn độ tin cậy:* Các mức `[T2: Proxy]` rút từ snippet tổng hợp của `search_web` (`hoteljob.vn`, `indeed.com`, `careerlink.vn`, `joboko.com`, `viecoday.com`, `validator.vn`), **chưa mở trực tiếp từng JD sống** để kiểm chứng net/gross và tip/SC đi kèm. Sai số ước lượng khoảng `±20–25%`. Ngoài ra, thực tế nhiều quán bar độc lập chỉ đóng BHXH trên lương tối thiểu vùng thay vì toàn bộ lương thực nhận.

---

## 3. Tổng Định Phí & Nguồn Gốc Giả Định `COGS = 25%` Tạm Thời

- **Tổng định phí tiền mặt (EBITDA):** `101,10 + 126,86 =` **`227,96 tr/tháng`** *(cũ: `231,21 tr`)*
- **Tổng định phí đủ khấu hao 36 tháng (EBIT):** `156,66 + 126,86 =` **`283,52 tr/tháng`** *(cũ: `286,77 tr`)*
- **Giải thích `COGS = 25%` (`[T3: Assumption]`):** Nguồn [`useforcs-prime-cost.txt`](../../knowledge/fnb-business-finance/_evidence/fnb-finance-261217/sources/useforcs-prime-cost.txt) (blog kế toán nhà hàng Mỹ FORCS, dẫn số liệu NRA 2024) **không** đặt `25%` là tiêu chuẩn chung — bài ghi tách riêng **đồ uống bar `18%–24%`** và **đồ ăn `28%–35%`**. Con số `25%` được chọn tạm làm mức pha trộn giữa hai dải trước khi có mô hình COGS bottom-up từ công thức thật.

*(Ghi chú thêm về `useforcs-prime-cost.txt`: bảng tóm tắt trong KB rút gọn còn 3 dòng, còn file gốc đủ 6 dòng: QSR `55–60%`, Fast-casual `58–63%`, Full-service casual `60–65%`, Fine dining `60–68%`, Bars & nightlife `55–60%`, Catering `45–55%`; vượt `70%` là vùng lỗ cấu trúc.)*

---

## 4. Ngưỡng Doanh Thu Thuần (Net Sales) — `COGS = 25%`, `26 ngày mở/tháng`

| Ngưỡng mục tiêu | Cũ *(Barista 8,5tr)* | **Mới *(Barista 6,0tr)*** | Chênh | DT / ngày | Prime Cost tại ngưỡng | Khách/ngày *(`@300k` / `@350k`)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Hòa vốn tiền mặt** (`EBITDA = 0`, chưa gỡ 2 tỷ) | `308,3 tr` | **`303,9 tr`** | `-4,3 tr` | `11,69 tr` | `66,7%` | `39` / `33` |
| **Hòa vốn EBIT** (`lãi = 0`, đủ khấu hao 36 th) | `382,4 tr` | **`378,0 tr`** | `-4,3 tr` | **`14,54 tr`** | **`58,6%`** | **`48` / `42`** |
| **Hoàn vốn 2 tỷ / 24 tháng** (tiền mặt trước thuế) | `419,4 tr` | **`415,1 tr`** | `-4,3 tr` | `15,96 tr` | `55,6%` | `53` / `46` |
| **Lãi EBIT `10%`** (`~43,6 tr/tháng`) | `441,2 tr` | **`436,2 tr`** | `-5,0 tr` | `16,78 tr` | `54,1%` | `56` / `48` |
| **Lãi EBIT `15%`** (`~70,9 tr/tháng`) | `477,9 tr` | **`472,5 tr`** | `-5,4 tr` | `18,17 tr` | `51,8%` | `61` / `52` |

*Đọc nhanh mối liên hệ với Prime Cost:* Ngay tại điểm **Hòa vốn EBIT (`378,0 tr`)**, Prime Cost của CUR8 đạt **`58,6%`** — sát vạch đỏ `55%–60%` của mô hình bar. Do tiền lương `126,86 tr` gần như đứng yên theo ca trực, khi doanh thu vượt điểm hòa vốn, tỷ trọng lương giảm dần (`41,7%` tại `303,9 tr` xuống `26,8%` tại `472,5 tr`), kéo Prime Cost tụt xuống `51,8%`.

---

## 5. Độ Nhạy (`COGS %`, Quỹ Lương & Chi Phí Còn Thiếu)

### 5.1. Theo `COGS %` (giữ quỹ lương mới `126,86 tr`)
| COGS % | Hòa vốn tiền mặt | **Hòa vốn EBIT (36 th)** | Lãi EBIT 10% | Lãi EBIT 15% |
| :---: | :---: | :---: | :---: | :---: |
| `22%` | `292,3 tr` | **`363,5 tr`** (`13,98 tr/ng`) | `416,9 tr` | `450,0 tr` |
| **`25%` *(Base)*** | **`303,9 tr`** | **`378,0 tr`** (`14,54 tr/ng`) | **`436,2 tr`** | **`472,5 tr`** |
| `28%` | `316,6 tr` | **`393,8 tr`** (`15,15 tr/ng`) | `457,3 tr` | `497,4 tr` |
| `30%` | `325,7 tr` | **`405,0 tr`** (`15,58 tr/ng`) | `472,5 tr` | `515,5 tr` |

### 5.2. Theo quỹ lương (tại `COGS = 25%`)
- **Chỉ lương gross (chưa BHXH/T13, `98,36 tr`):** Hòa vốn EBIT = **`340,0 tr`** (`13,08 tr/ng`); EBIT 10% = `392,3 tr`.
- **Quỹ lương cũ (`130,11 tr` loaded):** Thấp (`108,84 tr`) → BE `354,0 tr`; Cao (`157,14 tr`) → BE `418,4 tr`.

### 5.3. Nếu cộng thêm chi phí còn thiếu (DJ/Live Band, đá viên, bảo trì, POS/thẻ)
- *(Tính trên nền cũ `286,77 tr`, `COGS 25%`)* `+20 tr/tháng` → BE **`409,0 tr`**; `+40 tr/tháng` → BE **`435,7 tr`**; `+60 tr/tháng` → BE **`462,4 tr`**. *(Với quỹ lương mới giảm `3,25 tr`, trừ đi `~4,3 tr` doanh thu ở mỗi mốc.)*
