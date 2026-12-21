# Rubric Matrix v1.0 — Visual Essay Design System & Ontology

> **Trạng thái:** Đã khóa v1.0 (2026-12-21) · **Chủ sở hữu:** `repo-owner`  
> **Phạm vi (`R-001`):** Các trang Visual Essay trong `case-study/<slug>/` (`every-half`, `highlands-coffee`, `every-half-mplaza` và mọi bài mới sau này). Hai file `service-blueprint/*-cx-blueprint.html` nằm ngoài phạm vi.  
> **Mô hình vận hành:** **Maker** đọc rubric này *trước* khi làm để đúng ngay lần đầu. **Checker** chạy ở **session mới sạch context**, **KHÔNG đọc lời tự giải trình của Maker** — chỉ đối chiếu **sản phẩm thật + kết quả script máy + ảnh Playwright + luật/ngoại lệ do owner ký** (`rulings.json`, `rules.json`).

---

## 1. Ma trận Rubric (Analytic · 4 bậc · 4 tiêu chí độc lập)

| Tiêu chí · Trọng số · Câu hỏi cốt lõi | Mức 4 — Chuẩn mẫu tái dùng *(4 điểm)* | Mức 3 — Đạt chuẩn hệ thống *(3 điểm · Mốc Đạt)* | Mức 2 — Đáp ứng một phần *(2 điểm)* | Mức 1 — Rời rạc / Vỏ giống ruột khác *(1 điểm)* |
| --- | --- | --- | --- | --- |
| **C1. Nền tảng Token & Vật liệu UI** *(30%)*<br>*Màu, chữ, tương phản và mốc responsive có thật sự liên kết từ `tokens.css` (không tự gõ rời) hay không?* | Toàn bộ màu (trong CSS lẫn mã vẽ biểu đồ `app.js`), hệ chữ (`H1`, `H2`, `Body`, `Label`, `Caption`, số liệu), khoảng cách và mốc responsive (`40em` / `64em`) liên kết trực tiếp từ biến của `tokens.css`, đặt tên nhất quán tới mức **sửa một giá trị trong `tokens.css` là toàn trang và biểu đồ đổi theo mà không cần mở file bài**; cặp nhấn Navy `#000080` đạt AAA (`≥ 7,0:1`) trên mọi bề mặt xuất hiện. | Có `<link>` tới `../_design-system/tokens.css`. Toàn bộ màu (CSS và `app.js`), cỡ chữ (`var(--fs-*)`), khoảng cách và mốc responsive liên kết từ biến chuẩn (`0` mã hex rời trong CSS/`app.js`, `0` `@media` theo `px` lệch chuẩn, `0` `font-size` tự gõ rời); cặp nhấn Navy `#000080` đạt AAA (`≥ 7,0:1`) trên mọi bề mặt chính (`#f9f9f9`, `#ffffff`, `#fffcee`). | Có `<link>` tới `tokens.css` và dùng biến cho phần lớn bề mặt nền, nhưng vẫn trộn mã hex rời trong CSS hoặc `app.js`, hoặc tự gõ `font-size` / `@media` `px` ở một số khối khiến **đổi biến ở `tokens.css` không cập nhật đồng bộ toàn trang**. | Thiếu `<link>` tới `tokens.css` hoặc sao chép bộ biến riêng vào CSS bài; màu, cỡ chữ hoặc mốc responsive hoạt động tách rời khỏi thư viện gốc (dù nhìn trên trình duyệt có vẻ tương tự), hoặc độ tương phản chữ/nền chính dưới ngưỡng WCAG AA (`4,5:1`). |
| **C2. Component & Kiến trúc khung trang** *(30%)*<br>*Trang có tái sử dụng `essay.css` / `components.css`, không sửa tay tách gốc, đặt đúng thứ tự slot và đúng tên chuẩn hay không?* | Có `<link>` tới `../_design-system/essay.css` (và `../_design-system/components.css` khi dùng `.ui-*`). Mọi khối giao diện lặp lại gọi trực tiếp component của `essay.css` / `components.css`, dùng đúng thẻ ngữ nghĩa (`header`, `nav`, `main`, `section`, `aside`, `footer`), không giữ vỏ/class thừa từ bài cũ, `0` inline `style=""` và `0` thanh màu nhấn 1 cạnh (`R-010` / `DS-R13`); đủ slot đúng vị trí (`#progress-bar`, `header.masthead` sticky chứa `nav.chapter-nav` nhảy trúng từng hồi và tô sáng hồi đang đọc, `#tldr` + `#disclaimer` trước hồi đầu tiên, `#method` + `footer.site-footer` cuối bài), dùng thẳng làm khuôn mẫu scaffold cho bài mới không cần chỉnh cấu trúc. | Có `<link>` tới `../_design-system/essay.css` (và `../_design-system/components.css` khi dùng `.ui-*`). Các khối giao diện dùng đúng component thư viện (`0` inline `style=""` cứng trong HTML, `0` thanh màu nhấn dày ở 1 cạnh `top/bottom/left/right` theo `R-010`, không tạo class mới trùng chức năng với component lõi); đúng tên `#progress-bar` và đúng vị trí các slot bắt buộc (`header.masthead` sticky chứa `nav.chapter-nav` có `≥ 2` link neo `#...` hoạt động, `#tldr` + `#disclaimer` trước hồi đầu tiên, `#method` cuối bài trước `footer.site-footer`). | Có `<link>` tới `essay.css` và giữ phần lớn khung bắt buộc nhưng còn lỗi lắp ráp cục bộ: còn `style=""` cứng trong HTML, còn thanh màu nhấn 1 cạnh (`R-010`), đặt lệch tên chuẩn (như `progressBar`), đặt `nav.chapter-nav` nằm ngoài `header.masthead`, hoặc tự viết class mới thay cho component đã có trong thư viện. | Thiếu `<link>` tới `essay.css` hoặc tự dựng khung riêng tách khỏi kiến trúc slot chuẩn: thiếu ít nhất một khối bắt buộc (`#tldr`, `#disclaimer`, `#method`, `nav.chapter-nav`, hoặc `header.masthead` không dính `sticky`), hoặc xếp sai thứ tự (như đẩy `#method` lên trước nội dung chính). |
| **C3. Quản trị Ontology, Ngoại lệ & Ranh giới Brand** *(20%)*<br>*Phần đặc thù, màu thương hiệu Stage 4 và quyền sửa lõi có tuân thủ đúng luật do owner ký (`rulings.json`) hay không?* | Phần biểu đồ/mô-đun đặc thù của bài tách gọn trong file riêng (`local.css` / module JS riêng) và **có mã ngoại lệ khớp mục đã được owner ký trong `rulings.json`**; `git diff` xác nhận không sửa trái phép `tokens.css` / `essay.css` / `rules.json`; `brand-visual-dna.md` chỉ phục vụ tranh minh họa (không rò màu thương hiệu sang UI web); `#method` công bố minh họa AI nêu cụ thể tên công cụ/model và tách rõ khỏi số liệu thật. | Phần đặc thù của bài tách riêng khỏi lõi thư viện (không sửa bừa vào `tokens.css` / `essay.css` khi chưa có owner duyệt); mọi biến ngoại lệ (nếu có) có mã khớp mục do owner ký trong `rulings.json`; `brand-visual-dna.md` chỉ phục vụ tranh màu nước, không có biến màu brand hoặc màu cảm tính trong CSS web; `#method` ghi rõ minh họa tạo bằng AI tách biệt với số liệu thật. | Không kéo màu thương hiệu làm màu nhấn chính, nhưng trộn phần CSS đặc thù chung với phần nền hoặc có chỉnh sửa/biến ngoài lõi chưa có mã duyệt từ owner trong `rulings.json`; hoặc công bố minh họa AI mơ hồ không tách khỏi số liệu thật. | Đưa trực tiếp mã màu thương hiệu từ `brand-visual-dna.md` (hoặc tự đặt bảng màu cảm tính như `--plum`, `--terracotta`) vào UI web, tự ý sửa file thư viện chung làm ảnh hưởng bài khác (`git diff` lộ sửa trái phép), hoặc thiếu công bố minh họa AI trong `#method`. |
| **C4. Trải nghiệm đọc thật & Sẵn sàng dùng ngay** *(20%)*<br>*Mở chạy thật trên Desktop và Mobile, trang có đọc rõ, nhảy chương và tương tác không lỗi tới mức không cần sửa tay hay không?* | Chạy Playwright và soi ảnh Desktop (`1440×900`), Laptop (`1280×720`) và Mobile (`390×844`, `360×740`): `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang, `0` cắt dọc khung sticky (`≤ 2px`), `0` emoji thô; header sticky và `nav.chapter-nav` không che tiêu đề mục đích khi bấm nhảy; dấu chồng tiếng Việt không dính dòng kế tiếp (`line-height ≥ 1,5` cho UI và `≥ 1,65` cho văn xuôi), tiêu đề không rớt 1 từ lẻ ở dòng cuối; tranh màu nước hòa mép vào `#f9f9f9` không viền chữ nhật cứng — sẵn sàng publish mà không cần sửa tay. | Chạy Playwright và soi ảnh Desktop (`1440×900`), Laptop (`1280×720`) và Mobile (`390×844`, `360×740`): `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang, `0` cắt dọc khung sticky (`≤ 2px`), `0` emoji thô; bấm mọi link trong `nav.chapter-nav` nhảy trúng mục và điều khiển tương tác chính (tab, lọc, thanh kéo, nút chú thích) chạy không lỗi; tranh màu nước hòa nền giấy không viền cứng — không cần sửa tay lỗi hiển thị hay vận hành. | Trang mở được nhưng vẫn cần sửa tay nhẹ trước khi publish: ví dụ header dính che tiêu đề mục khi bấm nhảy chương, khung sticky bị cắt `> 2px` ở `1280×720`, một điều khiển tương tác không phản hồi, hoặc lộ viền chữ nhật cứng quanh tranh màu nước. | Phát sinh lỗi chặn việc đọc thật: có lỗi JS/console, ảnh không tải được, tràn ngang ở `390×844` hoặc `360×740`, chữ chồng/che mất nhau khi cuộn scrollytelling, dùng emoji thô, hoặc link nhảy chương hỏng. |

*(Ghi chú v1.0: Chủ đích chưa đưa tiêu chí điều khiển bằng bàn phím vào v1.0 để tập trung xử lý dứt điểm bài toán thư viện chung + ontology; xem xét bổ sung ở v2.0.)*

---

## 2. Quy tắc tính điểm, Ngưỡng Đạt (Cutscore) & Điều kiện liệt

- **Điểm tổng (dùng để đo tiến độ và ưu tiên sửa khi trượt):**
  `Tổng = 0.30 × C1 + 0.30 × C2 + 0.20 × C3 + 0.20 × C4` (thang `1.00` → `4.00`).
- **Điều kiện liệt (Conjunctive Hard Fail):**
  - **ĐẠT:** `min(C1, C2, C3, C4) >= 3` *(kéo theo Tổng `>= 3.00 / 4.00`)*.
  - **CHƯA ĐẠT (Liệt):** Bất kỳ tiêu chí nào `< 3` (`1` hoặc `2`) đều **KHÔNG ĐẠT** — kể cả khi Tổng `>= 3.00` (ví dụ `C1=2, C2=4, C3=4, C4=4` → Tổng `3.40`, **vẫn CHƯA ĐẠT**).
- **Trọng số `30/30/20/20` dùng để làm gì?** Xếp hạng mức hoàn thiện phía trên mốc Đạt (`3.00 → 4.00`) và ưu tiên Maker sửa `C1`/`C2` trước khi nhiều tiêu chí cùng trượt.
- **Quy tắc Formative cho Checker:** Với mọi tiêu chí `< 4`, Checker bắt buộc ghi **(a) bằng chứng cụ thể** (file, dòng, mã lỗi hoặc vùng ảnh chụp) và **(b) hành động sửa ngắn nhất** để lên mức `3` hoặc `4`.

---

## 3. Bộ 3 Mẫu Neo (Anchor Exemplars)

### Mẫu 1 — Mức Thấp: *"Vỏ giống, ruột giả"* (`every-half-mplaza` minh họa từ mốc gốc + giả định hiển thị tốt)
- **Tình huống:** Mở trình duyệt vẫn đọc được, không lỗi JS/ảnh (`C4 = 3`). Nhưng bên dưới không `<link>` tới `tokens.css` hay `essay.css`, còn `29` mã hex trong CSS + `77` mã hex trong `app.js`, `48` `font-size` rời, `4` `@media` px; đặt tên `id="progressBar"`, thiếu `#tldr` và `#disclaimer`, chưa có `nav.chapter-nav` trong header sticky; tự đặt `11` biến màu cảm tính (`--plum`, `--terracotta`, `--sage`...) không có mã duyệt trong `rulings.json`.
- **Chấm thử:** `C1 = 1` · `C2 = 1` · `C3 = 1` · `C4 = 3` → **Tổng = `1.40 / 4.00` → KHÔNG ĐẠT (Liệt C1, C2, C3)**.

### Mẫu 2 — Mức Đạt chuẩn: *Sẵn sàng publish, chưa thành khuôn mẫu*
- **Tình huống:** Có `<link>` `tokens.css` & `essay.css`; `0` mã hex rời CSS/JS, `0` `@media` px, `0` `font-size` rời, Navy `#000080` đạt AAA `15.21:1`. Đủ slot đúng thứ tự (`#progress-bar`, `header.masthead` sticky chứa `nav.chapter-nav` 4 link hoạt động, `#tldr` + `#disclaimer` đầu bài, `#method` cuối bài), `0` inline `style=""`. Biểu đồ đặc thù tách vào `local.css` và có mã ngoại lệ owner ký trong `rulings.json`; không sửa lõi; `#method` ghi rõ minh họa AI. Playwright `0` lỗi, `0` tràn ngang, `0` cắt dọc, nhảy chương đúng — **chỉ còn** 1 tiêu đề H2 bị rớt 1 chữ lẻ dòng cuối trên `390px` và `nav.chapter-nav` chưa tự tô sáng hồi đang cuộn.
- **Chấm thử:** `C1 = 3` · `C2 = 3` · `C3 = 3` · `C4 = 3` → **Tổng = `3.00 / 4.00` → ĐẠT (Publish được)**.

### Mẫu 3 — Mức Chuẩn mẫu: *Lấy nguyên làm scaffold cho bài mới*
- **Tình huống:** Đổi thử 1 biến `--c-brand-accent` trong bản nháp kiểm thử `tokens.css` → toàn trang lẫn biểu đồ SVG/canvas trong `app.js` đổi màu theo ngay mà không sửa file bài. HTML dùng đúng thẻ ngữ nghĩa, không sót vỏ/class thừa, `nav.chapter-nav` tự highlight hồi đang đọc. `local.css` tách gọn có mã duyệt trong `rulings.json`; `#method` ghi rõ tên công cụ/model tạo tranh AI; `git diff` xác nhận lõi thư viện sạch. Khi bấm nhảy chương trên `1440×900`, `1280×720`, `390×844` và `360×740`, header dính không che tiêu đề mục; `line-height` tiếng Việt không dính dấu (`1.5` UI / `1.65` prose), không chữ mồ côi.
- **Chấm thử:** `C1 = 4` · `C2 = 4` · `C3 = 4` · `C4 = 4` → **Tổng = `4.00 / 4.00` → ĐẠT (Chuẩn mẫu)**.

> **Bẫy nhắc nhớ (`Tổng cao vẫn rớt`):** `C1 = 2, C2 = 4, C3 = 4, C4 = 4` → Tổng `3.40 / 4.00`, nhưng **`min = 2 < 3` → KHÔNG ĐẠT** (Maker vẫn còn sửa tay hex/px ngoài `tokens.css`).

---

## 4. Prompt Test-Run cho AI Checker (mở ở session MỚI sạch context)

Copy nguyên khối dưới đây, thay `<slug>` rồi chạy trong một session mới (KHÔNG dán đoạn chat làm bài của Maker vào):

```text
Bạn là Checker độc lập (không có context từ quá trình làm bài).
Hãy chấm trang case-study/<slug>/ theo rubric tại:
  case-study/_design-system/ontology/rubric-v1.md

NGUYÊN TẮC BẮT BUỘC:
1. KHÔNG đọc hoặc tin lời tự giải trình của Maker. Chỉ dựa vào bằng chứng gốc:
   - case-study/<slug>/index.html, styles.css, local.css (nếu có), app.js, brand-visual-dna.md
   - case-study/_design-system/ontology/rulings.json và rules.json (luật do owner ký)
   - git diff (kiểm tra xem lõi tokens.css / essay.css / rules.json có bị sửa trái phép không)
   - Output trực tiếp của:
       python3 case-study/_design-system/scripts/verify_design_system.py --slug <slug>
       python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir case-study/<slug> --capture-screenshots <scratch-dir> --skip-contract
   - Mở trực tiếp ảnh desktop_1440_top.png và mobile_390_top.png bằng công cụ đọc ảnh (read_file).
2. Chấm lần lượt C1, C2, C3, C4 (điểm nguyên 1..4) theo đúng mô tả trong rubric-v1.md.
   Không cộng gộp lỗi của 1 file thiếu sang nhiều tiêu chí khác nhau trái ranh giới đã định.
3. Xuất kết quả theo đúng mẫu:
   - Bảng điểm: C1, C2, C3, C4, Điểm tổng = 0.3*C1 + 0.3*C2 + 0.2*C3 + 0.2*C4, min, Kết luận (ĐẠT / CHƯA ĐẠT).
   - Với mọi tiêu chí < 4: (a) Bằng chứng cụ thể (file:dòng hoặc vùng ảnh), (b) Hành động sửa ngắn nhất để lên mức 3/4.
   - Đánh dấu rõ bất kỳ chỗ nào cần owner ký ruling mới trước khi sửa.
```

---

## 5. Checklist Hiệu chuẩn 15 phút (khi thêm Checker/người chấm mới hoặc sửa Rubric)

- [ ] **Phút 0–5 (Chạy thử mù 2 mẫu):** Chạy prompt Checker ở 2 session mới độc lập trên cùng 1 bài (hoặc trên Mẫu 1 và Mẫu 2) để kiểm tra độ nhất quán.
- [ ] **Phút 5–10 (So lệch điểm):** Nếu 2 lần chấm lệch `≥ 1` bậc ở bất kỳ tiêu chí nào (đặc biệt qua ranh giới `2 ↔ 3` quyết định Đạt/Trượt), đọc lại đúng câu mô tả ô đó xem từ nào còn mơ hồ hoặc đang thiếu script kiểm.
- [ ] **Phút 10–15 (Khóa bản vá & ghi `rulings.json`):** Chỉ sửa câu chữ mô tả ô gây lệch (không nới ngưỡng để "cho qua bài"); ghi ngày cập nhật phiên bản rubric. Nếu cần thêm quy tắc mới (vd kiểm bàn phím ở v2.0), phải do `repo-owner` duyệt trước khi đưa vào bảng.
