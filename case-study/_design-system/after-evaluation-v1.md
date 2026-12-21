# Đánh giá Sau Di trú (After) — Visual Essay Design System v1.0

> **Vai trò:** Checker độc lập (session sạch context, không đọc lời tự giải trình của Maker)  
> **Thời điểm đo:** `2026-12-21 19:40 +07:00`  
> **Phiên bản Rubric:** `v1.0` (`case-study/_design-system/ontology/rubric-v1.md`)  
> **So sánh với mốc gốc:** `case-study/_design-system/baseline-evaluation-v1.md` (`2026-12-21 15:58 +07:00`)  
> **Phạm vi (`R-001`):** 3 trang Visual Essay (`every-half`, `highlands-coffee`, `every-half-mplaza`). Hai file `service-blueprint/*-cx-blueprint.html` nằm ngoài phạm vi.

---

## 1. Bảng so sánh Trước (Baseline) vs Sau (After)

Công thức: `Tổng = 0.30 × C1 + 0.30 × C2 + 0.20 × C3 + 0.20 × C4` (thang `1.00 → 4.00`).  
Điều kiện đạt (`rubric-v1.md`): **`min(C1, C2, C3, C4) >= 3`** (Conjunctive Hard Fail: có bất kỳ tiêu chí `< 3` → **CHƯA ĐẠT**).

| Bài Visual Essay | Giai đoạn | Máy (`DS-R01..14`) | C1 (30%) | C2 (30%) | C3 (20%) | C4 (20%) | Điểm tổng | `min` | Kết luận |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `every-half` | Trước | `4/12` | `1` | `1` | `2` | `3` | `1,60 / 4,00` | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |
| **`every-half`** | **Sau** | **`14/14`** | **`3`** | **`2`** | **`3`** | **`2`** | **`2,50 / 4,00`** *(+0,90)* | **`2`** | **CHƯA ĐẠT** *(Liệt C2, C4)* |
| `highlands-coffee` | Trước | `4/12` | `1` | `1` | `1` | `3` | `1,40 / 4,00` | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |
| **`highlands-coffee`** | **Sau** | **`14/14`** | **`3`** | **`2`** | **`3`** | **`4`** | **`2,90 / 4,00`** *(+1,50)* | **`2`** | **CHƯA ĐẠT** *(Liệt C2)* |
| `every-half-mplaza` | Trước | `3/12` | `1` | `1` | `1` | `3` | `1,40 / 4,00` | `1` | **CHƯA ĐẠT** *(Liệt C1, C2, C3)* |
| **`every-half-mplaza`** | **Sau** | **`14/14`** | **`3`** | **`3`** | **`3`** | **`2`** | **`2,80 / 4,00`** *(+1,40)* | **`2`** | **CHƯA ĐẠT** *(Liệt C4)* |

> **Nhận xét trọng tâm:** Cả 3 bài đã **đạt tuyệt đối mọi script máy hiện có** (`verify_design_system.py --all`: `14/14` × 3; `verify_components_parity.py`: `58/58 PASS`; `verify_web_qa.py`: `PASS` × 3), nhưng khi Checker kiểm chứng trực tiếp mã nguồn và runtime Playwright theo đúng `rubric-v1.md`, **cả 3 bài vẫn trượt Conjunctive Hard Fail (`min = 2 < 3`)** do các lỗi thật mà script máy chưa bắt:
> - `every-half` & `highlands-coffee`: còn viết lại hàng loạt class song song thay cho component lõi có sẵn trong `essay.css` (`C2 = 2`).
> - `every-half`: bị cắt cuộn nội bộ tới `76px` / `58px` / `9px` bên trong khung sticky `.roastery-stage` và `.bp-stage` ở Laptop `1280×720` (`C4 = 2`).
> - `every-half-mplaza`: dùng `<div>` thay cho `<section>` ở `#act2Scrolly`, `#act3Scrolly`, `#act4Scrolly` khiến `scroll-margin-top = 0px` và header sticky (`61px`) che khuất tiêu đề `<h3>` (`top = 13px`) trên mobile `390×844` (`C4 = 2`).

---

## 2. Kết quả kiểm chứng gốc (Raw Evidence Summary)

### 2.1. Script máy & Parity
- `python3 case-study/_design-system/scripts/verify_design_system.py --all` → **exit `0`**:
  - `every-half`: **`14/14 PASS (100.0%)`** (`0` brand override, `0` hex CSS/JS, `0` `@media px`, `0` raw CSS `font-size`, `0` HTML inline `style=""`, `0` R-010 stripes, Navy `#000080` contrast `15.21:1` trên `#f9f9f9`, `16.01:1` trên `#ffffff`, `15.56:1` trên `#fffcee`, `16.01:1` trắng trên `#000080`, `inter=True`, `forbidden=0`).
  - `highlands-coffee`: **`14/14 PASS (100.0%)`** (mọi chỉ số sạch như trên; `6` link trong `nav.chapter-nav`).
  - `every-half-mplaza`: **`14/14 PASS (100.0%)`** (mọi chỉ số sạch như trên; `6` link trong `nav.chapter-nav`).
- `python3 case-study/_design-system/scripts/verify_components_parity.py` → **exit `0`**: `58 geometry checks PASS · 0 hex · 0 R-010 stripes · 0 ontology errors · 0 mobile overflow` (`138 tokens | 11 textStyles | 10 spacing | 28 icons | 8 slots | 80 components (+2 native) | 14 rules | 14 rulings`).
- `python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir case-study/<slug> --capture-screenshots <scratch-dir> --skip-contract` → **exit `0`** cho cả 3 bài:
  - `every-half`: `PASS` (`0` emojis, `0` JS/img errors, `0` mobile overflow, `14` interactive checks).
  - `highlands-coffee`: `PASS` (`0` emojis, `0` JS/img errors, `0` mobile overflow, `10` interactive checks).
  - `every-half-mplaza`: `PASS` (`0` emojis, `0` JS/img errors, `0` mobile overflow, `12` interactive checks).

### 2.2. Kiểm tra `git status` / `git diff` (phạm vi & file lõi)
- **File lõi sạch (`0` diff):** `tokens.css`, `ontology/rules.json`, `ontology/rulings.json`, `scripts/verify_design_system.py`.
- **`service-blueprint/*` (ngoài phạm vi `R-001`):**
  - `case-study/every-half/service-blueprint/`: **`0` diff**, không bị đụng chạm.
  - `case-study/highlands-coffee/service-blueprint/`: thư mục mới untracked (`??`), không làm hỏng file cũ (nằm ngoài phạm vi 3 trang Visual Essay).
- **Chỉnh sửa CHƯA có ruling trong working tree thư viện chung (cần owner rà soát ở Mục 4):**
  - `case-study/_design-system/essay.css`: xóa 5 dòng `.madlib-select` (gỡ viền/bóng `--c-data-pulse`).
  - `case-study/_design-system/components.css` (`+185` dòng) và `components.js` (`+220` dòng): thêm `.ui-select-menu` (`0` hex, `0` forbidden font, **nhưng dòng `631` dùng biến không tồn tại `var(--fw-normal)`**; `--slider-pct` và `--progress-pct` có giá trị fallback an toàn).
  - `case-study/_design-system/ontology/icons.json`, `rubric-components-v1.md`, `preview.html`, `storybook.html`, `verify_components_parity.py`: chuyển `arrow-down`/`arrow-left`/`arrow-right` sang `deprecated` (chỉ dùng `chevron-*`).
  - `.agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py`: bổ sung hỗ trợ `local.css`, phục vụ từ `case-study/` khi dùng shared DS, và smoke-test `.ui-select-menu__trigger` / `.ui-slider` (không nới lỏng hay tắt gate cũ).
  - *(Ngoài phạm vi DS: có các thay đổi untracked/modified trong `knowledge/web-ui-ux-mobile-first/`, `knowledge/tldr-fnb-case-study/` và `case-study/highlands-coffee/05-cx-discover-envision.md`.)*

### 2.3. Kiểm tra Playwright bổ sung của Checker & soi ảnh `read_file`
- **Kiểm tra đổi token (`tokens.css` route override):** Thay `--c-brand-accent: #123456`, `--c-data-cogs: #654321`, `--c-data-ebit: #123456` → khi reload, **cả 3 bài đổi 100% màu SVG** (`#10149f`/`#fb923c`/`#000080` cũ biến mất hoàn toàn, thay bằng `#123456`/`#654321`). `every-half-mplaza` còn tự đổi ngay không cần reload khi có event `input`.
- **Kiểm tra scroll-spy `nav.chapter-nav` (cuộn tới 95% trang không bấm link):** **cả 3 bài** giữ nguyên `active = ['#tldr']` (chỉ đổi `.is-active` khi click).
- **Kiểm tra ảnh `loading="lazy"` sau khi cuộn hết trang:** cả 3 bài tải đủ `100%` ảnh (`1280×720`, `mix-blend-mode: multiply`). Riêng `highlands-coffee` có thêm `mask-image: radial-gradient(...)`.
- **Kiểm tra `line-height`, tràn ngang, rớt từ lẻ H1/H2 (`390×844`), và độ dày viền đơn cạnh:**
  - `line-height`: body `1.65`, UI `1.5` trên cả 4 viewport (`1440×900`, `1280×720`, `390×844`, `360×740`) cho cả 3 bài.
  - Tràn ngang: `False` trên cả 4 viewport cho cả 3 bài.
  - Viền dày `>= 2px` một cạnh (`R-010`): `0` trên runtime DOM cho cả 3 bài.
  - Rớt 1 từ lẻ dòng cuối trên `H1`/`H2` (`390×844`): `[]` (sạch) cho cả 3 bài.
- **Soi trực tiếp 6 ảnh `desktop_1440_top.png` & `mobile_390_top.png` bằng `read_file`:**
  - `every-half`: header sticky gọn (`8` link ngang desktop, nút `Mục lục` mobile), chữ Inter rõ dấu chồng, không rớt từ lẻ trên H1/deck/byline. Tranh `hero-every-half.jpg` (`165 KB`, mép `(255,255,253)` lệch `6` so với `#f9f9f9`) hòa nền sạch, không thấy viền cứng rõ rệt.
  - `highlands-coffee`: header sticky gọn (`6` link ngang desktop, nút `Mục lục` mobile), **lỗi baseline `"tháng."` rớt dòng lẻ trên `mobile_390_top.png` đã được sửa** (`mỗi&nbsp;tháng.` ở `index.html:61`). Tranh `hero-highlands.jpg` có mask elip tan mềm vào `#f9f9f9`, không viền cứng.
  - `every-half-mplaza`: header sticky gọn (`6` link ngang desktop, nút `Mục lục` mobile), **lỗi baseline dấu `·` thừa cuối dòng ở `hero__meta` trên `mobile_390_top.png` đã được sửa** (mỗi mục 1 dòng sạch). Bố cục hero căn trái bám trực tiếp `.hero` của `essay.css`; tranh `hero-every-half-mplaza.jpg` (`159 KB`, mép lệch tối đa `12` so với `#f9f9f9`) hòa nền tốt (chỉ còn sắc kem rất mờ sát biên ở màn `1440px` không mask).

---

## 3. Chi tiết chấm điểm từng bài (Formative — mọi tiêu chí `< 4`)

### 3.1. `case-study/every-half/` — Tổng `2,50 / 4,00` (`CHƯA ĐẠT` · Liệt C2, C4)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Liên kết `../_design-system/tokens.css`, `0` hex CSS/JS, `0` `@media px`, `0` CSS `font-size` rời, tương phản Navy `#000080` đạt `15.21:1` AAA (`DS-R01/03/08/09/11/12/14 PASS`), test đổi biến `tokens.css` cập nhật đồng bộ cả SVG khi reload.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `case-study/every-half/app.js:279,300,326-328,428,810,819,830,843,847,865`: `12` thuộc tính SVG `font-size` tự gõ cứng (`9.5`, `10.5`, `11`, `11.5`, `12`, `12.5`, `34`) và `font-family="Inter, sans-serif"` thay vì đọc từ token/CSS.
    - `case-study/every-half/local.css:102,292,308,333,398,407,848,906,1000,1106,1144`: còn khoảng cách/padding px lẻ (`1px 6px`, `2px var(--sp-2)`, `margin-top: 2px`) và `line-height: 1` (`.annot-plus`).
    - `case-study/every-half/app.js:238-257,422-438,787-794,856`: fallback tên màu cứng (`'orange'`, `'blue'`, `'purple'`, `'green'`, `'gray'`, `'navy'`) trong `dsColor()`.
    - `case-study/_design-system/components.css:631`: tham chiếu biến không tồn tại `var(--fw-normal)` (trong `tokens.css:103` là `--fw-regular: 400`).
    - Ghi chú nhỏ: `local.css:353` còn comment `(#fffcee / #d8ce78)` (không ảnh hưởng runtime).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Chuyển `font-family` & `font-size` của `<text>` SVG trong `app.js` sang class CSS dùng `var(--font-sans)` / `var(--fs-*)` (xóa nhãn `< 12px` nếu áp sàn `--fs-xs`), quy đổi `padding`/`margin-top` px lẻ về `--sp-*`, sửa `--fw-normal` → `--fw-regular` tại `components.css:631`.

- **C2 — Component & Kiến trúc khung trang: `2 / 4`** *(Baseline: `1` → `+1`, **LIỆT**)*
  - **Đã cải thiện:** Liên kết `essay.css` + `components.css`, `0` inline `style=""` HTML (`DS-R10`), `0` thanh màu nhấn 1 cạnh (`DS-R13`), có `#progress-bar`, `header.masthead` sticky chứa `nav.chapter-nav` (`8` link), `#tldr` + `#disclaimer` trước act đầu, `#method` trước `footer.site-footer`.
  - *(a) Bằng chứng cụ thể (< 4 — nguyên nhân liệt Mức 2):*
    - Tự viết mới **5 nhóm class song song thay thế component đã có sẵn trong `essay.css`**:
      1. `.intro-wrapper`, `.intro-kicker`, `.intro-title`, `.intro-deck`, `.intro-byline` (`index.html:59-67`, `local.css:21-75`) thay cho `.hero`, `.hero__kicker`, `.hero__deck`, `.hero__meta` (`essay.css:364-394`).
      2. `.tldr-kpis`, `.tldr-kpi` (`index.html:84-97`, `local.css:111-147`) thay cho `.kpi-strip`, `.kpi-card` (`essay.css:489-537`).
      3. `.tldr-list` (`index.html:99`, `local.css:149-163`) thay cho `.tldr-card__list` (`essay.css:465`).
      4. `.pill` / `.pill--*` (`local.css:290-303`) trùng chức năng `.data-pill` / `.data-pill--*` (`essay.css:547-589`).
      5. `.method` (`index.html:1132`, `local.css:1294-1329`) thay cho `.method-section` (`essay.css:798-817`).
    - `.bp-tab` (`index.html:797-800`, `local.css:1044-1074`) viết lại mẫu tab thay cho `.receipt-tab` / `.ui-tabs`.
    - Sót class chết `.masthead__desktop-only` (`local.css:8-16`) và comment cũ `<!-- ACT 0: HERO & INTRO (max-width: 600px serif prose) -->` (`index.html:57`).
    - `nav.chapter-nav` không tự tô sáng hồi đang đọc khi cuộn (`app.js:26-32` chỉ đổi `.is-active` khi click; kiểm chứng cuộn 95% trang vẫn `active = ['#tldr']`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Thay 5 nhóm class song song bằng class lõi `essay.css` (`.hero*`, `.kpi-strip`/`.kpi-card`, `.tldr-card__list`, `.data-pill`, `.method-section`) và `.bp-tab` → `.receipt-tab` (hoặc xin owner bổ sung biến thể `--centered` vào `essay.css`), xóa `.masthead__desktop-only` + sửa comment dòng `57`, thêm `IntersectionObserver` đồng bộ `.chapter-nav__link.is-active` theo hồi đang cuộn.

- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `3 / 4`** *(Baseline: `2` → `+1`)*
  - **Đạt mốc 3:** `local.css` tách gọn theo `R-007` (`essays.json:7`), `0` rò màu brand từ `brand-visual-dna.md` (`DS-R02 PASS`), `#method` (`index.html:1143`) ghi rõ công cụ `image-generator` trên Antigravity và tách minh bạch khỏi số liệu thật.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `git diff` ghi nhận các thay đổi chưa có ruling trong `rulings.json` ở thư viện chung: `essay.css` (xóa 5 dòng `.madlib-select`), `components.css` (`+185` dòng), `components.js` (`+220` dòng), `ontology/icons.json` (deprecated `arrow-*`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Trình `repo-owner` ký ruling cập nhật `rulings.json` cho các thay đổi `essay.css` / `components.css` / `icons.json` (hoặc hoàn tác những phần không duyệt).

- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `2 / 4`** *(Baseline: `3` → `-1`, **LIỆT**)*
  - **Lý do giảm từ 3 xuống 2:** Trước đây không có `max-height` ép hộp cuộn; sau di trú, `local.css:233-240` đặt `max-height: calc(100svh - var(--header-height) - var(--sp-6)); overflow-y: auto;` (`638px` ở laptop `1280×720`) khiến nội dung hai stage vượt khung và bị **cắt dọc nội bộ `> 2px`**.
  - *(a) Bằng chứng cụ thể (< 4 — nguyên nhân liệt Mức 2):*
    - Đo Playwright trực tiếp ở `1280×720` (cuộn từng `data-step` vào giữa màn):
      - `#act-roastery` (`.roastery-stage`): Step `11` có `scrollH = 714px > clientH = 638px` (**cắt `76px`**); Step `12` có `scrollH = 696px > clientH = 638px` (**cắt `58px`**); `tileH = 672px > availH = 663px`.
      - `#act-cx` (`.bp-stage`): Steps `13–16` có `scrollH = 647px > clientH = 638px` (**cắt `9px`**); `tileH = 672px > availH = 663px`.
    - `verify_web_qa.py:276-291` bỏ sót vì chỉ so bounding box ngoài `sr.height` vs `tr.height` mà không so `stage.scrollHeight` vs `stage.clientHeight`.
    - Các mục còn lại tốt: `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang (`390×844` & `360×740`), `0` emoji, cả 8 link `nav.chapter-nav` nhảy trúng (`elTop = 76px > hdrB = 57px`), `line-height` `1.65`/`1.5`, `0` từ lẻ trên H1/H2 `390×844`, tranh hero hòa nền (`desktop_1440_top.png`, `mobile_390_top.png`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Nén nhẹ khoảng cách/padding dọc hoặc thu nhỏ `viewBox` / `max-height` của `.roast-svg` và `.bp-lanes` trong `local.css` ở `@media (min-width: 64em)` (và bỏ padding dư đẩy `tileH = 672px` vượt `663px`) để `stage.scrollHeight <= 638px` trên cả 5 act ở `1280×720`; cập nhật `verify_web_qa.py` kiểm thêm `stage.scrollHeight - stage.clientHeight <= 2`.

---

### 3.2. `case-study/highlands-coffee/` — Tổng `2,90 / 4,00` (`CHƯA ĐẠT` · Liệt C2)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Liên kết `../_design-system/tokens.css`, `0` hex CSS/JS, `0` `@media px`, `0` CSS `font-size` rời, Navy `#000080` AAA `15.21:1` (`DS-R01/03/08/09/11/12/14 PASS`), test đổi biến `tokens.css` cập nhật đồng bộ cả SVG khi reload.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `case-study/highlands-coffee/app.js:335,338`: `2` thuộc tính SVG `font-size` cứng (`22`, `11`) và `font-family="Inter, sans-serif"`.
    - `case-study/highlands-coffee/app.js:326,335,338`: fallback tên màu cứng (`'currentColor'`, `'black'`, `'gray'`).
    - `case-study/highlands-coffee/local.css:93,190,414,633,784`: micro-spacing px lẻ (`padding: 2px var(--sp-2)`, `1px 6px`, `margin-top: 2px`, `gap: 3px`) và `max-width: 680px/620px/780px/210px`.
    - `case-study/_design-system/components.css:631`: biến không tồn tại `var(--fw-normal)`.
    - Ghi chú nhỏ: `local.css:307` còn comment `(#fffcee / #d8ce78)`.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Dùng class CSS (`var(--font-sans)`, `var(--fs-*)`) cho 2 thẻ `<text>` trong SVG donut ở `app.js:335-338`, chuẩn hóa px lẻ trong `local.css` về `--sp-*`, sửa `--fw-normal` → `--fw-regular` tại `components.css:631`.

- **C2 — Component & Kiến trúc khung trang: `2 / 4`** *(Baseline: `1` → `+1`, **LIỆT**)*
  - **Đã cải thiện:** Liên kết `essay.css` + `components.css`, dùng đúng `.method-section` và `<article class="step">`, `0` HTML inline `style=""`, `0` R-010 stripes, `#progress-bar`, `header.masthead` sticky chứa `nav.chapter-nav` (`6` link), `#tldr` + `#disclaimer` trước act đầu, `#method` trước `footer.site-footer`.
  - *(a) Bằng chứng cụ thể (< 4 — nguyên nhân liệt Mức 2):*
    - Tự viết mới **4 nhóm class song song thay thế component có sẵn trong `essay.css`**:
      1. `.intro-wrapper`, `.intro-kicker`, `.intro-title`, `.intro-deck`, `.intro-byline` (`index.html:57-65`, `local.css:18-71`) thay cho `.hero*` (`essay.css:364-394`).
      2. `.tldr-kpis`, `.tldr-kpi` (`index.html:82-95`, `local.css:102-138`) thay cho `.kpi-strip`, `.kpi-card` (`essay.css:489-537`).
      3. `.tldr-list` (`index.html:97`, `local.css:140-154`) thay cho `.tldr-card__list` (`essay.css:465`).
      4. `.pill` / `.pill--*` (`local.css:188-203`) trùng chức năng `.data-pill` / `.data-pill--*` (`essay.css:547-589`).
    - Sót class chết `.masthead__desktop-only` (`local.css:8-16`).
    - `app.js:329` chèn inline `style="transition: opacity 200ms ease;"` vào `<path>` SVG.
    - `nav.chapter-nav` không tự tô sáng hồi đang đọc khi cuộn (`app.js:35-41` chỉ cập nhật khi click; kiểm chứng cuộn 95% trang vẫn `active = ['#tldr']`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Chuyển 4 nhóm class song song về component lõi `essay.css` (`.hero*`, `.kpi-strip`/`.kpi-card`, `.tldr-card__list`, `.data-pill`), xóa `.masthead__desktop-only`, chuyển `transition` SVG sang rule CSS trong `local.css`, thêm `IntersectionObserver` tô sáng `.chapter-nav__link.is-active` theo hồi đang đọc.

- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Gỡ sạch toàn bộ màu thương hiệu `#B22830` / `#8E1E24` / `--c-espresso` / `--c-matcha` / `--c-amber` (`DS-R02 PASS`), `local.css` tách riêng theo `R-007`, `#method` (`index.html:608`) ghi rõ `Antigravity (image-generator)` khớp `stage4-art.json` và tách khỏi ảnh/chứng từ thật.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `git diff` có chỉnh sửa chưa có ruling trong `rulings.json` ở thư viện chung (`essay.css`, `components.css`, `components.js`, `icons.json`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Trình `repo-owner` ký ruling cập nhật cho các chỉnh sửa thư viện chung ở Mục 4 (không cần sửa nội dung C3 của riêng bài Highlands).

- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `4 / 4`** *(Baseline: `3` → `+1`)*
  - **Bằng chứng đạt mức 4:** `0` lỗi JS/console, `0` ảnh vỡ (`3/3` ảnh `1280×720` load sạch), `0` tràn ngang ở `1440×900`, `1280×720`, `390×844`, `360×740`, `0` cắt dọc sticky ở `1280×720` (`472/472`, `433/433`, `602/602`, `diff = 0px`, tất cả `< 663px` khả dụng), `0` emoji thô, `10` kiểm tra tương tác PASS. Cả 6 link `nav.chapter-nav` nhảy trúng và không bị header che (`elTop = 76px > hdrB = 57px`, `headingTop = 98–168px`). `line-height` body `1.65` / UI `1.5`, dấu chồng tiếng Việt tách rõ. Soi `desktop_1440_top.png` và `mobile_390_top.png`: lỗi rớt từ lẻ `"tháng."` ở `intro-deck` đã hết (`mỗi&nbsp;tháng.`), `0` H1/H2 rớt 1 từ lẻ trên `390×844`, tranh màu nước có `radial-gradient` mask tan mềm hoàn toàn vào `#f9f9f9` không lộ viền cứng.
  - *(Ghi chú thông tin, không hạ điểm: `assets/hero-highlands.jpg` dung lượng `385 KB`, đạt ngưỡng Stage 4 `<= 500 KB` nhưng vượt mục tiêu `< 180 KB` cho ảnh Hero trong `illustration-style-guide.md`.)*

---

### 3.3. `case-study/every-half-mplaza/` — Tổng `2,80 / 4,00` (`CHƯA ĐẠT` · Liệt C4)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Liên kết `../_design-system/tokens.css`, `0` hex CSS/JS, `0` `@media px`, `0` CSS `font-size` rời, Navy `#000080` AAA `15.21:1` (`DS-R01/03/08/09/11/12/14 PASS`), test đổi biến `tokens.css` đổi đồng bộ cả SVG khi reload lẫn khi trigger `input` mà không cần reload.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `case-study/every-half-mplaza/app.js:1429-1466,1525-1526,1540,1598-1614`: `20` thuộc tính SVG `font-size` tự gõ cứng (`9`, `9.5`, `10`, `11`, `11.5`, `12` — nhiều nhãn dưới sàn `12px`), kèm `3` chuỗi `style="font-family: Inter, sans-serif; font-variant-numeric: tabular-nums;"` (`app.js:1426,1543,1596`).
    - `case-study/every-half-mplaza/app.js:1393-1415`: `23` tên màu CSS fallback rời trong `getChartPalette()` (`'aliceblue'`, `'crimson'`, `'hotpink'`, `'sandybrown'`, `'mediumpurple'`, v.v.).
    - `case-study/every-half-mplaza/local.css:59,112`: `max-width: 960px/1280px` không tham chiếu biến layout trong `tokens.css`.
    - `case-study/_design-system/components.css:631`: biến không tồn tại `var(--fw-normal)`.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Chuyển `font-family`/`font-variant-numeric`/`font-size` của 3 SVG trong `app.js` sang class CSS trong `local.css` dùng `var(--font-sans)` & `var(--fs-xs)`, sửa `--fw-normal` → `--fw-regular` tại `components.css:631`.

- **C2 — Component & Kiến trúc khung trang: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Là bài bám sát scaffold `essay.css` nhất: liên kết `tokens.css` + `essay.css` + `components.css`, dùng trực tiếp `.hero*`, `.tldr-card*`, `.disclaimer-box*`, `.kpi-strip--4`, `.kpi-card*`, `.method-section`, `.site-footer`, `#progress-bar` đúng tên chuẩn (`DS-R04`), `header.masthead` sticky chứa `nav.chapter-nav` (`6` link), `0` inline `style=""` HTML (`DS-R10`), `0` R-010 stripes (`DS-R13`), **`0` class thừa** trong `local.css`.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `case-study/every-half-mplaza/index.html:131,186,239`: dùng thẻ `<div class="tile-wrapper" id="act2Scrolly|act3Scrolly|act4Scrolly">` thay vì thẻ ngữ nghĩa `<section>`. *(Hệ quả che tiêu đề khi nhảy chương được chấm tại C4, không tính trùng.)*
    - `case-study/every-half-mplaza/index.html:298`: dùng `<div class="tbl-nav" role="navigation">` thay vì `<nav>`.
    - `case-study/every-half-mplaza/local.css:205-247,358-376,532-559`: khai báo lại/ghi đè `.receipt-tab`, `.annot-btn`, `.madlib-select`, `.control-select` (đã có ở `essay.css:610-661`) và thêm `.method-box` chồng lên `.method-section`.
    - `nav.chapter-nav` không tự tô sáng hồi đang đọc khi cuộn (`app.js:1772-1778` chỉ cập nhật khi click; cuộn 95% trang vẫn `active = ['#tldr']`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Đổi 3 `<div id="act*Scrolly">` thành `<section>` và `.tbl-nav` thành `<nav>`, gỡ các block ghi đè trùng `.madlib-select`/`.control-select`/`.receipt-tab`/`.annot-btn`/`.method-box` trong `local.css`, thêm `IntersectionObserver` tự tô sáng `.chapter-nav__link.is-active`.

- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `3 / 4`** *(Baseline: `1` → `+2`)*
  - **Đạt mốc 3:** Gỡ sạch toàn bộ `11` biến màu thương hiệu/cảm tính (`--plum`, `--terracotta`, `--sage`, `--walnut`, `--slate`, `--amber`, `--teal`, `--rose`, `--cool-grey`, v.v. — `DS-R02 PASS`), `local.css` tách gọn theo `R-007`, `#method` (`index.html:321`) tách rõ minh họa AI khỏi ảnh thực địa.
  - *(a) Bằng chứng cụ thể (< 4):*
    - `case-study/every-half-mplaza/index.html:321` chưa nêu cụ thể công cụ/model tạo ảnh AI: *"(chưa ghi tên phiên bản mô hình cụ thể trong Stage 4 manifest)"* — kiểm tra `case-study/every-half-mplaza/contracts/stage4-art.json` đúng là thiếu trường `generationTool`.
    - `git diff` có chỉnh sửa chưa có ruling trong `rulings.json` ở thư viện chung (`essay.css`, `components.css`, `components.js`, `icons.json`).
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Ghi rõ tên công cụ/model tạo tranh vào `contracts/stage4-art.json` (từ log Stage 4 gốc, **không đoán**) và cập nhật `#method` (`index.html:321`), đồng thời xin `repo-owner` ký ruling cho các thay đổi thư viện chung ở Mục 4.

- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `2 / 4`** *(Baseline: `3` → `-1`, **LIỆT**)*
  - **Lý do giảm từ 3 xuống 2:** Trước đây chưa có `nav.chapter-nav`; sau khi gắn `header.masthead` sticky + `nav.chapter-nav`, ba đích neo `id="act2Scrolly"`, `id="act3Scrolly"`, `id="act4Scrolly"` lại là thẻ `<div>` nên **không nhận** quy tắc `section[id], aside[id], article[id] { scroll-margin-top: var(--scroll-offset); }` của `essay.css:43-47`.
  - *(a) Bằng chứng cụ thể (< 4 — nguyên nhân liệt Mức 2):*
    - Kiểm chứng Playwright trực tiếp (click thật, đợi cuộn mượt `1,6s`):
      - **Mobile `390×844` (`hdrB = 61px`):**
        - `#act2Scrolly` (`<div>`, `smt = 0px`): `elTop = 0px`, **`h3Top = 13px < 61px`** (bị header sticky che `48px` tiêu đề!).
        - `#act3Scrolly` (`<div>`, `smt = 0px`): `elTop = 0px`, **`h3Top = 13px < 61px`** (bị header sticky che `48px` tiêu đề!).
        - `#act4Scrolly` (`<div>`, `smt = 0px`): `elTop = 0px`, **`h3Top = 13px < 61px`** (bị header sticky che `48px` tiêu đề!).
      - **Desktop `1440×900` (`hdrB = 57px`):** cả 3 đích `<div>` đáp tại **`elTop = 0px < hdrB = 57px`** (mép trên khối bị header che `57px`; riêng `h3Top = 89px` nhờ sticky của `.viz-tile`).
    - Các mục còn lại tốt: `0` lỗi JS/console, `0` ảnh vỡ, `0` tràn ngang (`390×844` & `360×740`), `0` cắt dọc sticky ở `1280×720` (`453/453`, `453/453`, `546/546`), `0` emoji, `line-height` `1.65`/`1.5`, `0` H1/H2 rớt 1 từ lẻ trên `390×844`, `hero__meta` trên `mobile_390_top.png` đã sạch dấu `·` thừa.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Đổi 3 thẻ `<div class="tile-wrapper" id="act2Scrolly|act3Scrolly|act4Scrolly">` (`index.html:131,186,239`) thành `<section class="tile-wrapper" id="...">` (tự nhận `scroll-margin-top: 76px` từ `essay.css:43-47`), hoặc thêm `[id].tile-wrapper { scroll-margin-top: var(--scroll-offset); }` vào `essay.css`.

---

## 4. Các điểm cần `repo-owner` ký ruling mới / rà soát

1. **[CẦN RULING MỚI] Xác nhận các thay đổi chưa ghi ruling trong thư viện chung (`git diff`):**
   - `essay.css` (`-5` dòng xóa viền/bóng `--c-data-pulse` của `.madlib-select`).
   - `components.css` (`+185` dòng) & `components.js` (`+220` dòng) thêm `.ui-select-menu` (Tầng 3 `R-013`) — **kèm sửa lỗi `var(--fw-normal)` → `var(--fw-regular)` tại `components.css:631`**.
   - `ontology/icons.json` & `rubric-components-v1.md`: đánh dấu `deprecated` cho `arrow-down`, `arrow-left`, `arrow-right` (chỉ dùng `chevron-*`, cập nhật `R-012`).
2. **[CẦN QUYẾT ĐỊNH CHÍNH SÁCH `R-007` / `essay.css`] Biến thể Hero căn trái vs căn giữa & `pill` nội dòng:**
   - Chốt xem `every-half` và `highlands-coffee` **bắt buộc di trú** sang `.hero*`, `.kpi-strip`/`.kpi-card`, `.tldr-card__list`, `.data-pill`, `.method-section` của `essay.css`, hay `repo-owner` bổ sung biến thể hợp lệ (ví dụ `.hero--centered`, `.data-pill--inline`) vào `essay.css` để cả 3 bài dùng chung 1 bộ class duy nhất.
3. **[CẦN RULING BỔ SUNG `R-008` / `R-011`] Quy chuẩn `font-size` và thuộc tính `style` cho `<text>` SVG trong `app.js`:**
   - Chốt rõ nhãn `<svg>` có bị áp sàn `12px` (`--fs-xs`) như HTML không (hiện `every-half-mplaza` có nhãn `9px`/`9.5px` và `every-half` có `9.5px`/`10.5px`/`11px`/`11.5px`).
4. **[KHUYẾN NGHỊ NÂNG CẤP VALIDATOR] Bịt 3 điểm mù đã khiến `14/14` & `HG-09` lọt lỗi thật:**
   - `verify_web_qa.py:276-291`: kiểm thêm `stage.scrollHeight - stage.clientHeight <= 2` (bắt cắt cuộn nội bộ ở `1280×720` như `every-half` cắt `76px`/`58px`/`9px`).
   - `verify_web_qa.py`: bấm thật từng link `nav.chapter-nav` ở `1440×900` và `390×844` rồi kiểm `elTop >= headerBottom - 1` và `headingTop >= headerBottom - 1` (bắt lỗi `every-half-mplaza` che `<h3>`).
   - `verify_design_system.py`: kiểm biến `var(--*)` không tồn tại (bắt `--fw-normal`), kiểm scroll-spy khi cuộn và rà class song song thay thế `essay.css`.
5. **[KHÔNG TỰ ĐOÁN] Công cụ/model tạo tranh AI của `every-half-mplaza`:**
   - Cần đối chiếu log Stage 4 gốc (nếu còn) trước khi điền `generationTool` vào `contracts/stage4-art.json` và `index.html:321`.

---

## 5. Thứ tự ưu tiên sửa ngắn nhất để cả 3 bài vượt ngưỡng ĐẠT (`min >= 3`)

1. **`every-half-mplaza` (`2,80 → ≥ 3,00`, gần ĐẠT nhất):** Đổi 3 `<div id="act*Scrolly">` sang `<section>` → gỡ liệt `C4` ngay lập tức (`C4: 2 → 3/4`).
2. **`highlands-coffee` (`2,90 → ≥ 3,00`):** Chuyển `.intro-*`, `.tldr-kpis`/`.tldr-kpi`, `.tldr-list`, `.pill` sang `.hero*`, `.kpi-strip`/`.kpi-card`, `.tldr-card__list`, `.data-pill` của `essay.css` (hoặc cập nhật `essay.css` có ruling) → gỡ liệt `C2` (`C2: 2 → 3`, `C4 = 4`).
3. **`every-half` (`2,50 → ≥ 3,00`):** (1) Thu gọn chiều cao nội dung `.roastery-stage` (`-76px`) và `.bp-stage` (`-9px`) ở `1280×720` → gỡ liệt `C4`; (2) Chuyển 5 nhóm class song song (`.intro-*`, `.tldr-kpis`/`.tldr-kpi`, `.tldr-list`, `.pill`, `.method`) sang class lõi `essay.css` → gỡ liệt `C2`.
4. **Dùng chung để tiến tới Mức 4:** Sửa `--fw-normal` → `--fw-regular` tại `components.css:631`, thêm scroll-spy `.chapter-nav__link.is-active` vào JS, chuẩn hóa `<text>` SVG sang class CSS, và hoàn tất ruling `rulings.json` cho các chỉnh sửa thư viện chung.
