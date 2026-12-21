# Đánh giá Mốc Ban đầu (Baseline) — Visual Essay Design System v1.0

> **Thời điểm đo:** `2026-12-21 15:58 +07:00`  
> **Phiên bản Rubric:** `v1.0` (`case-study/_design-system/ontology/rubric-v1.md`)  
> **Phạm vi (`R-001`):** 3 trang Visual Essay (`every-half`, `highlands-coffee`, `every-half-mplaza`). Hai file `service-blueprint/*-cx-blueprint.html` nằm ngoài phạm vi.  
> **Bối cảnh đo:** Đây là **mốc baseline trước khi thư viện chung `tokens.css` và `essay.css` tồn tại**. Chấm điểm độc lập dựa trên mã nguồn hiện hành, kết quả `verify_design_system.py --all`, kết quả Playwright `verify_web_qa.py` và soi trực tiếp ảnh `desktop_1440_top.png`, `mobile_390_top.png`.

---

## 1. Bảng tổng hợp điểm Baseline (3 bài)

Công thức: `Tổng = 0.30 × C1 + 0.30 × C2 + 0.20 × C3 + 0.20 × C4`.  
Điều kiện đạt (`rubric-v1.md`): `min(C1, C2, C3, C4) >= 3`.

| Bài Visual Essay | Máy (`DS-R01..12`) | C1 (30%) | C2 (30%) | C3 (20%) | C4 (20%) | Điểm tổng | `min` | Kết luận |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `every-half` | `4/12` (33,3%) | `1` | `1` | `2` | `3` | **1,60 / 4,00** | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |
| `highlands-coffee` | `4/12` (33,3%) | `1` | `1` | `1` | `3` | **1,40 / 4,00** | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |
| `every-half-mplaza` | `3/12` (25,0%) | `1` | `1` | `1` | `3` | **1,40 / 4,00** | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |

---

## 2. Chi tiết đánh giá từng bài (Formative)

### 2.1. `case-study/every-half/` — Tổng `1,60 / 4,00` (`CHƯA ĐẠT`)

- **C1 — Nền tảng Token & Vật liệu UI: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (`index.html:21` chỉ `<link rel="stylesheet" href="styles.css" />`, không liên kết `tokens.css`; tự định nghĩa `27` biến `:root` tại `styles.css:7-42`). `DS-R03` FAIL (`122` mã hex rời trong `styles.css`, gồm `105` mã ngoài `:root`, `56` giá trị khác nhau). `DS-R08` FAIL (`2` `@media` dùng px: `max-width: 1100px`, `max-width: 600px`). `DS-R09` FAIL (`102` khai báo `font-size` rời, `41` giá trị khác nhau). `DS-R11` FAIL (`55` mã hex rời trong `app.js`, `27` giá trị khác nhau).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/tokens.css`, xóa khối `:root` cục bộ và thay toàn bộ `122` hex CSS + `55` hex trong `app.js` bằng `var(--...)` / `getComputedStyle`, chuẩn hóa `font-size` về `var(--fs-*)` và chuyển 2 `@media` px sang `40em` / `64em`.
- **C2 — Component & Kiến trúc khung trang: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (thiếu `<link>` tới `../_design-system/essay.css`). `DS-R05` FAIL (`header.masthead` tại `index.html:26` không có `position: sticky` trong `styles.css:92-100`; `nav.chapter-nav` nằm ngoài `header.masthead` tại `index.html:155-163`). `DS-R10` FAIL (`18` thuộc tính `style="..."` cứng trong `index.html`). Đạt `DS-R04` (`id="progress-bar"` tại `index.html:24`), `DS-R06` (`#tldr` dòng `60`, `#disclaimer` dòng `111`), `DS-R07` (`#method` dòng `1138`, `footer.site-footer` dòng `1153`).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/essay.css`, đưa `nav.chapter-nav` vào trong `header.masthead` sticky, và gỡ bỏ toàn bộ `18` thuộc tính `style="..."` trong `index.html`.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `2 / 4`**
  - *Bằng chứng:* Không kéo màu thương hiệu `#6E58A0` từ `brand-visual-dna.md:10` sang UI web; `#method` (`index.html:1149`) công bố rõ công cụ AI (`image-generator` trên Antigravity) và tách bạch khỏi biểu đồ số liệu. Tuy nhiên `DS-R02` FAIL vì còn `1` biến màu ngoài lõi (`--c-forest: #2f5d46` tại `styles.css:32`) chưa có mã duyệt trong `rulings.json`, và toàn bộ CSS biểu đồ đặc thù (Sunburst, 47-Store Unit Chart, Roastery, Service Blueprint slice) đang trộn chung trong `styles.css` (`1.830` dòng).
  - *Hành động sửa ngắn nhất để lên mức 3:* Bỏ `--c-forest` (dùng token màu dữ liệu chuẩn hoặc xin ruling nếu cần giữ), tách phần CSS đặc thù sang `local.css` có mã ngoại lệ trong `rulings.json`.
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `3 / 4`**
  - *Bằng chứng:* Playwright `verify_web_qa.py` PASS `HG-07..HG-11` (`0` emoji thô, `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang ở `390×844` và `360×740`, `10` kiểm tra tương tác PASS). Soi ảnh `desktop_1440_top.png` và `mobile_390_top.png`: chữ tiếng Việt rõ, không dính dấu chồng, tranh màu nước hòa mép vào nền `#f9f9f9` không viền chữ nhật cứng. Chưa đạt mức 4 vì chưa có `header.masthead` sticky tích hợp `nav.chapter-nav` để kiểm tra chống che tiêu đề khi nhảy chương.
  - *Hành động sửa ngắn nhất để lên mức 4:* Sau khi tích hợp `header.masthead` sticky + `nav.chapter-nav`, bổ sung `scroll-margin-top` khớp chiều cao header và tự tô sáng hồi đang đọc.

---

### 2.2. `case-study/highlands-coffee/` — Tổng `1,40 / 4,00` (`CHƯA ĐẠT`)

- **C1 — Nền tảng Token & Vật liệu UI: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (`index.html:21` không liên kết `tokens.css`; tự khai báo `41` biến `:root` tại `styles.css:6-65`). `DS-R03` FAIL (`41` mã hex rời trong `styles.css`, gồm `17` ngoài `:root`, `32` unique). `DS-R08` FAIL (`2` `@media` px: `max-width: 1100px`, `max-width: 680px`). `DS-R09` FAIL (`63` `font-size` rời, `30` unique). `DS-R11` FAIL (`33` mã hex rời trong `app.js`, `9` unique).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/tokens.css`, xóa `:root` cục bộ, thay toàn bộ hex trong CSS/`app.js` bằng biến chuẩn, chuẩn hóa `font-size` và `@media`.
- **C2 — Component & Kiến trúc khung trang: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (thiếu `../_design-system/essay.css`). `DS-R05` FAIL (`header.masthead` có `position: sticky` nhưng thiếu hoàn toàn `nav.chapter-nav`, `0` link). `DS-R10` FAIL (`13` thuộc tính `style="..."` cứng trong `index.html`). Đạt `DS-R04` (`index.html:24`), `DS-R06` (`#tldr` dòng `60`, `#disclaimer` dòng `108`), `DS-R07` (`#method` dòng `596`, `footer.site-footer` dòng `628`).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/essay.css`, thêm `nav.chapter-nav` (`>= 2` link neo `#...`) vào bên trong `header.masthead`, và loại bỏ `13` inline `style="..."`.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `1 / 4`**
  - *Bằng chứng:* `DS-R02` FAIL (`4` vi phạm trực tiếp ranh giới `R-002`): trích trực tiếp màu thương hiệu `#B22830` từ `brand-visual-dna.md:8` làm `--c-brand-accent: #b22830` tại `styles.css:18` cùng các biến brand `--c-brand-dark: #8e1e24`, `--c-espresso: #53382c`, `--c-matcha: #5f8d4e`, `--c-amber: #d9a441` (`styles.css:19-23`). CSS đặc thù trộn chung trong `styles.css` (`1.379` dòng). Công bố minh họa AI tại `#method` (`index.html:612`) đạt (nêu rõ `image-generator` trên Antigravity và tách khỏi chứng từ tài chính).
  - *Hành động sửa ngắn nhất để lên mức 3:* Gỡ bỏ toàn bộ biến màu thương hiệu Highlands khỏi CSS web (dùng màu nhấn Navy `#000080` theo `R-006`), tách phần biểu đồ đặc thù sang `local.css` có mã ruling.
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `3 / 4`**
  - *Bằng chứng:* Playwright `verify_web_qa.py` PASS `HG-07..HG-11` (`0` emoji thô, `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang ở `390×844` và `360×740`, `8` kiểm tra tương tác PASS). Soi ảnh `desktop_1440_top.png` và `mobile_390_top.png`: bố cục đọc rõ, tranh màu nước hòa nền `#f9f9f9` không viền cứng. Trên `mobile_390_top.png`, đoạn `intro-deck` bị rớt 1 từ lẻ (`"tháng."`) ở dòng cuối.
  - *Hành động sửa ngắn nhất để lên mức 4:* Bổ sung `nav.chapter-nav` hoạt động kèm `scroll-margin-top`, và dùng `\u00A0` (non-breaking space) chống rớt từ lẻ trên mobile.

---

### 2.3. `case-study/every-half-mplaza/` — Tổng `1,40 / 4,00` (`CHƯA ĐẠT`)

- **C1 — Nền tảng Token & Vật liệu UI: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (`index.html:16` không liên kết `tokens.css`; tự khai báo `24` biến `:root` tại `styles.css:6-38`). `DS-R03` FAIL (`29` mã hex rời trong `styles.css`, gồm `9` ngoài `:root`, `25` unique). `DS-R08` FAIL (`4` `@media` px: `1100px`, `960px`, `600px`, `480px`). `DS-R09` FAIL (`48` `font-size` rời, `26` unique). `DS-R11` FAIL (`77` mã hex rời trong `app.js`, `33` unique).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/tokens.css`, xóa `:root` cục bộ, thay `29` hex CSS và `77` hex `app.js` bằng token chuẩn, quy chuẩn `font-size` và `@media`.
- **C2 — Component & Kiến trúc khung trang: `1 / 4`**
  - *Bằng chứng:* `DS-R01` FAIL (thiếu `../_design-system/essay.css`). `DS-R04` FAIL (đặt sai tên `id="progressBar"` tại `index.html:19` thay vì `id="progress-bar"`). `DS-R05` FAIL (`header.masthead` không `sticky`, thiếu `nav.chapter-nav`, `0` link). `DS-R06` FAIL (thiếu hoàn toàn `#tldr` và `#disclaimer`). Đạt `DS-R07` (`#method` dòng `290`, `footer.site-footer` dòng `302`) và `DS-R10` (`0` inline `style=""`).
  - *Hành động sửa ngắn nhất để lên mức 3:* Liên kết `../_design-system/essay.css`, đổi `id="progressBar"` thành `id="progress-bar"`, bổ sung `nav.chapter-nav` trong `header.masthead` sticky, và thêm đủ khối `#tldr` + `#disclaimer` trước nội dung phân tích chính.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `1 / 4`**
  - *Bằng chứng:* `DS-R02` FAIL (`11` vi phạm): đưa trực tiếp màu thương hiệu `#6E58A0` từ `brand-visual-dna.md:8` vào `--plum: #6e58a0` (`styles.css:18`) và tự đặt loạt biến màu cảm tính (`--plum-dark`, `--plum-tint`, `--terracotta`, `--sage`, `--walnut`, `--slate`, `--amber`, `--teal`, `--rose`, `--cool-grey` tại `styles.css:19-28`). Công bố minh họa AI trong `#method` (`index.html:296`) tách bạch khỏi ảnh thực địa nhưng chưa nêu cụ thể tên công cụ/model tạo ảnh.
  - *Hành động sửa ngắn nhất để lên mức 3:* Xóa toàn bộ 11 biến màu brand/cảm tính, dùng Navy `#000080` và bảng màu dữ liệu chuẩn từ `tokens.css`; tách phần CSS đặc thù (5 bảng tính ngược, bộ giả lập hòa vốn) sang `local.css` có mã duyệt trong `rulings.json`; bổ sung tên công cụ/model tạo tranh AI vào `#method`.
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `3 / 4`**
  - *Bằng chứng:* Playwright `verify_web_qa.py` PASS `HG-07..HG-11` (`0` emoji thô, `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang ở `390×844` và `360×740`, `10` kiểm tra tương tác PASS). Soi ảnh `desktop_1440_top.png` và `mobile_390_top.png`: chữ rõ, không dính dấu tiếng Việt, tranh màu nước hòa nền `#f9f9f9` không viền khung cứng. Trên `mobile_390_top.png`, dòng `hero__meta` để sót ký tự phân cách `·` ở cuối dòng 1 và dòng 2 khi xuống hàng.
  - *Hành động sửa ngắn nhất để lên mức 4:* Tích hợp `nav.chapter-nav` sticky kèm `scroll-margin-top` và ẩn/xử lý dấu `·` thừa khi `hero__meta` xuống hàng trên mobile.

---

## 3. Bảng tổng hợp "Nợ hệ thống" lặp lại ở cả 3 bài (Đầu vào cho Bước 3)

| Nhóm nợ hệ thống | Hiện trạng lặp lại ở cả 3 bài | Cần đưa vào đâu ở Bước 3 |
| :--- | :--- | :--- |
| **Token nền & chữ phân mảnh** | Cả 3 bài tự khai báo `:root` riêng (`27` / `41` / `24` biến) và tự gõ `font-size` rời (`102` / `63` / `48` khai báo). | **`tokens.css`**: Khóa bộ màu giấy (`#f9f9f9`, `#ffffff`, `#fffcee`), màu chữ, màu nhấn Navy `#000080` (`R-006`), bảng màu dữ liệu ngữ nghĩa (COGS, Labor, Rent, OpEx, D&A, HQ, EBIT), và thang cỡ chữ `--fs-*` chuẩn. |
| **Hardcode màu hex trong biểu đồ JS** | Cả 3 bài hardcode tổng cộng `165` mã hex trong `app.js` (`55` / `33` / `77`), đổi `tokens.css` không đổi màu biểu đồ. | **`tokens.css` + quy ước `ontology/`**: Khai báo đủ token màu biểu đồ (`--c-data-*`) để `app.js` đọc qua `getComputedStyle(document.documentElement)`. |
| **Breakpoint px lệch chuẩn** | Dùng `max-width` theo `px` không đồng nhất (`1100px`, `960px`, `680px`, `600px`, `480px`). | **`essay.css`**: Viết mobile-first chuẩn `R-005` với 2 mốc duy nhất `@media (min-width: 40em)` và `@media (min-width: 64em)`. |
| **Header & điều hướng chương không đồng bộ** | `every-half` để `nav.chapter-nav` ngoài header không sticky; `highlands-coffee` có header sticky nhưng thiếu `nav.chapter-nav`; `every-half-mplaza` thiếu cả hai và đặt sai `id="progressBar"`. | **`essay.css` + `ontology/`**: Chuẩn hóa component `.progress-bar` (`#progress-bar`), `header.masthead` sticky chứa `nav.chapter-nav` cuộn ngang gọn trên mobile (`R-003`), kèm `scroll-margin-top`. |
| **Khung đầu/cuối bài & Detach Instance** | `every-half-mplaza` thiếu `#tldr` và `#disclaimer`; `every-half` (`18`) và `highlands-coffee` (`13`) còn inline `style=""`. | **`essay.css` + `ontology/`**: Khóa slot chuẩn `#tldr`, `#disclaimer`, `#method`, `footer.site-footer` (`R-004`) và bổ sung utility/component class thay thế inline `style=""`. |
| **Rò màu thương hiệu Stage 4 vào UI web** | `highlands-coffee` (`#b22830`) và `every-half-mplaza` (`#6e58a0` + 10 màu cảm tính) đưa thẳng màu từ `brand-visual-dna.md` vào CSS web. | **`ontology/` & `verify_design_system.py`**: Duy trì `DS-R02` chặn tuyệt đối màu brand trong CSS web; mọi bài dùng chung Navy `#000080`. |

---

## 4. Phần đặc thù cần tách `local.css` & Đánh dấu cần `repo-owner` ký ruling mới

Các khối trực quan hóa đặc thù theo từng câu chuyện **không nên nhồi vào `essay.css`** mà cần tách sang `case-study/<slug>/local.css` (vẫn dùng màu từ `tokens.css`, `0` hex rời, `0` `@media` px):

1. **`every-half/local.css`:** Bố cục thẻ hóa đơn nhiệt (`receipt-card`), biểu đồ Sunburst cấu trúc lãi 15%, biểu đồ đơn vị 47 cửa hàng (`store-unit-grid`), bảng đối chiếu 4 tầng tự rang và lát cắt Service Blueprint.
2. **`highlands-coffee/local.css`:** Đồ họa 4 bánh răng kinh tế, so sánh biên gộp Phin Sữa Đá / Trà Sen Vàng / Freeze, và biểu đồ mở rộng 1.117 quán + Nhà máy Cái Mép.
3. **`every-half-mplaza/local.css`:** Thanh kéo giả lập hòa vốn tương tác (Break-even simulator) và hệ thống 5 bảng tính ngược chi tiết (CapEx, mặt bằng, lương, OpEx, COGS).

**Đánh dấu cần `repo-owner` ký ruling mới trước khi di trú (Bước 3):**
- **[CẦN RULING MỚI] `R-007` (Quy chuẩn `local.css` & danh mục ngoại lệ biểu đồ đặc thù):** Xác nhận cơ chế cho phép mỗi bài có 1 file `local.css` chứa layout đặc thù cho biểu đồ/bảng riêng, với điều kiện tuân thủ `DS-R02`, `DS-R03`, `DS-R08`, `DS-R09` và được đăng ký mã ngoại lệ trong `rulings.json`.
- **[CẦN RULING MỚI] `R-008` (Bảng màu dữ liệu ngữ nghĩa dùng chung cho biểu đồ):** Chốt số lượng và mã hex của bộ token `--c-data-*` trong `tokens.css` (ví dụ 6–8 màu phân biệt cho COGS, Labor, Rent, OpEx, D&A, HQ, EBIT) để cả 3 bài thay thế toàn bộ `165` mã hex trong `app.js` mà không cần xin ngoại lệ màu rời từng bài.
