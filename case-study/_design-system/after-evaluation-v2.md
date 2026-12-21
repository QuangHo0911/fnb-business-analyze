# Đánh giá Sau Sửa lỗi Lần 2 (After v2) — Visual Essay Design System v1.0

> **Vai trò:** Checker độc lập (session mới sạch context, không dùng bối cảnh cũ, không đọc lời tự giải trình của Maker)  
> **Thời điểm đo:** `2026-12-21 20:25 +07:00`  
> **Phiên bản Rubric:** `v1.0` (`case-study/_design-system/ontology/rubric-v1.md`)  
> **Mốc đối chiếu:** `baseline-evaluation-v1.md` (`2026-12-21 15:58 +07:00`) → `after-evaluation-v1.md` (`2026-12-21 19:40 +07:00`) → `after-evaluation-v2.md`  
> **Phạm vi (`R-001`):** 3 trang Visual Essay (`every-half`, `highlands-coffee`, `every-half-mplaza`). Hai thư mục `service-blueprint/*` nằm ngoài phạm vi.

---

## 1. Bảng so sánh điểm 3 cột: Baseline → After v1 → After v2

Công thức (`rubric-v1.md`): `Tổng = 0.30 × C1 + 0.30 × C2 + 0.20 × C3 + 0.20 × C4` (thang `1.00 → 4.00`).  
Điều kiện đạt (Conjunctive Hard Fail): **`min(C1, C2, C3, C4) >= 3`**.

| Bài Visual Essay | Tiêu chí | `baseline-evaluation-v1.md` | `after-evaluation-v1.md` | `after-evaluation-v2.md` | Thay đổi (v1 → v2) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`every-half`** | Máy (`DS-R`) | `4/12` | `14/14` | **`15/15`** | `+1 rule` |
| | C1 (30%) | `1` | `3` | **`3`** | `0` |
| | C2 (30%) | `1` | `2` *(liệt)* | **`3`** | **`+1` (gỡ liệt)** |
| | C3 (20%) | `2` | `3` | **`4`** | **`+1`** |
| | C4 (20%) | `3` | `2` *(liệt)* | **`4`** | **`+2` (gỡ liệt)** |
| | **Điểm tổng (`min`)** | **`1,60` (`1`)** | **`2,50` (`2`)** | **`3,40 / 4,00` (`3`)** | **`+0,90` (+1,80 vs Baseline)** |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **Chuyển ĐẠT** |
| **`highlands-coffee`** | Máy (`DS-R`) | `4/12` | `14/14` | **`15/15`** | `+1 rule` |
| | C1 (30%) | `1` | `3` | **`3`** | `0` |
| | C2 (30%) | `1` | `2` *(liệt)* | **`4`** | **`+2` (gỡ liệt)** |
| | C3 (20%) | `1` | `3` | **`4`** | **`+1`** |
| | C4 (20%) | `3` | `4` | **`4`** | `0` |
| | **Điểm tổng (`min`)** | **`1,40` (`1`)** | **`2,90` (`2`)** | **`3,70 / 4,00` (`3`)** | **`+0,80` (+2,30 vs Baseline)** |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **Chuyển ĐẠT** |
| **`every-half-mplaza`** | Máy (`DS-R`) | `3/12` | `14/14` | **`15/15`** | `+1 rule` |
| | C1 (30%) | `1` | `3` | **`3`** | `0` |
| | C2 (30%) | `1` | `3` | **`3`** | `0` |
| | C3 (20%) | `1` | `3` | **`3`** | `0` |
| | C4 (20%) | `3` | `2` *(liệt)* | **`4`** | **`+2` (gỡ liệt)** |
| | **Điểm tổng (`min`)** | **`1,40` (`1`)** | **`2,80` (`2`)** | **`3,20 / 4,00` (`3`)** | **`+0,40` (+1,80 vs Baseline)** |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **Chuyển ĐẠT** |

> **Kết luận tổng quát:** Cả **3/3** trang Visual Essay đều **ĐẠT** ngưỡng `min(C1..C4) >= 3` của `rubric-v1.md` và sẵn sàng publish (`highlands-coffee: 3,70` > `every-half: 3,40` > `every-half-mplaza: 3,20`). Mọi tiêu chí dưới `4` còn lại đều là nợ tinh gọn nhỏ (spacing/max-width px lẻ trong `local.css`, vài mở rộng CSS cục bộ nhẹ, và thiếu `generationTool` trong Stage 4 manifest của `every-half-mplaza`).

---

## 2. Kết quả 5 bộ kiểm tự động (Chỉ đọc / Kiểm)

| Lệnh kiểm | Exit code | Kết quả đo trực tiếp |
| :--- | :---: | :--- |
| `python3 case-study/_design-system/scripts/verify_design_system.py --all` | `0` | **`15/15 PASS (100.0%)` cho cả 3 bài** (`DS-R01..DS-R15`: `0` brand override, `0` hex CSS/JS, `0` `@media px`, `0` raw CSS `font-size`, `0` HTML inline `style=""`, `0` R-010 stripes, Navy `#000080` AAA `15.21:1` trên `#f9f9f9` / `16.01:1` trên `#ffffff` / `15.56:1` trên `#fffcee` / `16.01:1` trắng trên `#000080`, `inter=True`, `forbidden=0`, `undef_vars=0`, `dup_core=0`). |
| `python3 case-study/_design-system/scripts/verify_components_parity.py` | `0` | **`58 geometry checks PASS`** (gồm `SelectMenu radius=6` + đóng bằng `Escape` và `DropdownMenu radius=6`), `0 hex · 0 R-010 stripes · 0 ontology errors · 0 mobile overflow` (`138 tokens | 11 textStyles | 10 spacing | 28 icons | 8 slots | 80 components (+2 native) | 15 rules | 15 rulings`). |
| `verify_web_qa.py --project-dir case-study/every-half-mplaza --capture-screenshots /tmp/ds-check-v2/mplaza` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 12 interactive checks).` |
| `verify_web_qa.py --project-dir case-study/highlands-coffee --capture-screenshots /tmp/ds-check-v2/highlands` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 10 interactive checks).` |
| `verify_web_qa.py --project-dir case-study/every-half --capture-screenshots /tmp/ds-check-v2/every-half` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 16 interactive checks).` |

> **Cải tiến validator trong `git diff`:** `.agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py` hiện đã bổ sung (1) kiểm `innerClip = stage.scrollHeight - stage.clientHeight <= 2` ở `1280×720`, (2) kiểm header che đích neo `#...` của mọi link trong `header.masthead nav.chapter-nav` ở `1440×900` và `390×844`, và (3) smoke-test mở/chọn `.ui-select-menu__trigger` và `.ui-slider`. Không có gate cũ nào bị tắt hoặc nới lỏng.

---

## 3. Kiểm chứng riêng 6 lỗi từng rớt / tồn đọng ở `after-evaluation-v1.md`

| # | Hạng mục kiểm tra | Trạng thái | Bằng chứng đo trực tiếp |
| :-: | :--- | :---: | :--- |
| **1** | **C2: Class song song trùng chức năng** (`.intro-*`, `.tldr-kpis`, `.tldr-list`, `.pill`, `.method`, `.bp-tab`) | **ĐÃ SỬA SẠCH** *(còn vài điểm nhỏ)* | Quét nghiêm ngặt HTML + `local.css` của cả 3 bài: **`0` hit** cho `.intro-*`, `.tldr-kpis`, `.tldr-kpi`, `.tldr-list`, `.pill`/`.pill--*` rời (lưu ý: `data-pill--*` là modifier hợp lệ của `.data-pill`), `.method` rời, `.method-box`, `.bp-tab`, `.masthead__desktop-only`. Cả 3 bài đều dùng `.hero*`, `.kpi-strip`/`.kpi-card`, `.tldr-card__list`, `.method-section`, `.receipt-tab` (`every-half` 6 nút gồm 4 tab BP; `highlands-coffee` 3; `every-half-mplaza` 4). Comment cũ `serif prose` tại `every-half/index.html:57` đã sửa. *Lưu ý nhỏ:* `every-half/index.html:796` còn `.bp-tabs` làm khung lưới bọc 4 `.receipt-tab`; `every-half-mplaza/index.html:298` đã đổi `<div role="navigation">` thành `<nav class="tbl-nav">` nhưng vẫn tự style nút `.tbl-nav-btn` (`local.css:205-239`). |
| **2** | **C4: Cắt nội dung `1280×720` trên `every-half` & header che đích neo mobile trên `every-half-mplaza`** | **ĐÃ SỬA SẠCH** *(ghi nhận lệch `1px` biên ngoài)* | **`every-half` `1280×720`:** `innerClip = 0px` và `tileInnerClip = 0px` trên **17/17 step** (`step 0..16`). Riêng `#act-roastery` giảm từ `714/638` (`76px`) & `696/638` (`58px`) xuống `588/588` & `570/570`; `#act-cx` giảm từ `647/638` (`9px`) xuống `571/571`. `local.css:104-119` nới `max-height` lên `calc(100svh - var(--header-height) - var(--sp-4))` và nén `.roast-svg` (`max-height: 215px`). *(Ghi nhận nhỏ: ở cả `every-half` và `highlands-coffee`, `tileH = 664px` > `availH = 663px` lệch **`1px`** vì `--header-height: 56px` tại `tokens.css:146` còn `header.masthead` thực render `57px` gồm `border-bottom: 1px`; vẫn nằm trong ngưỡng `≤ 2px` của rubric và `topClip/botClip` âm `-28..-141px`, không cắt chữ hay biểu đồ.)* **`every-half-mplaza` mobile `390×844` (`hdrB = 61px`):** 3 thẻ tại `index.html:131,186,239` đã đổi từ `<div>` sang `<section class="tile-wrapper" id="act2Scrolly|act3Scrolly|act4Scrolly">`, nhận `scroll-margin-top: 76px`. Click thật qua `details.toc-menu` → **`elTop = 76px`, `hTop = 89px` (`> 61px`), `tocOpen = false`** trên cả 3 act (v1 là `elTop = 0, hTop = 13`). `#tldr` (`76/76`), `#tables` (`76/112`) và `#method` (`smt = 76`, PASS kiểm instant jump trong `verify_web_qa.py`) đều sạch. `every-half-mplaza` `1280×720`: `9/9` step `tileH = 455..548px < availH = 663px`, `innerClip = 0`. |
| **3** | **`components.css`: biến `var(--*)` chưa khai báo (như `--fw-normal`)** | **ĐÃ SỬA SẠCH** | Grep `--fw-normal` trên toàn bộ `_design-system/` + 3 bài: **`0` hit**. `components.css:631` đã sửa thành `font-weight: var(--fw-regular);` (khai báo tại `tokens.css:103`). Quét nghiêm ngặt cả 6 file (`tokens.css`, `essay.css`, `components.css`, 3× `local.css`): **`undef_no_fallback = []`** (`0` biến thiếu không có fallback). Chỉ còn 3 chỗ dùng fallback an toàn cho biến JS runtime trong `components.css`: `--slider-pct` (`L797, L798`, fallback `40%`) và `--progress-pct` (`L1188`, fallback `50%`). |
| **4** | **Scroll-spy thanh chương `nav.chapter-nav` của cả 3 bài** | **ĐÃ HOẠT ĐỘNG ĐÚNG** | Cả 3 `app.js` đã bổ sung `updateActiveNav()` gắn listener `scroll` passive (`marker = window.scrollY + 140`, tự chọn link cuối khi cách đáy `<= 40px`):<br>• `every-half` (`app.js:929-948`): Desktop `0.0→#tldr`, `0.15→#act-receipts`, `0.3→#act-sunburst`, `0.5→#act-stores`, `0.7→#act-roastery`, `0.85→#act-cx`, `0.96→#act-outro`, `1.0→#method`. Mobile `0.0→#tldr`, `0.35→#act-sunburst`, `0.7→#act-cx`, `1.0→#method`.<br>• `highlands-coffee` (`app.js:43-62`): Desktop `0.0→#tldr`, `0.15→#act-receipts`, `0.3/0.5→#act-sunburst`, `0.7→#act-stores`, `0.85/0.96→#act-outro`, `1.0→#method`. Mobile `0.0→#tldr`, `0.35→#act-sunburst`, `0.7→#act-stores`, `1.0→#method`.<br>• `every-half-mplaza` (`app.js:1824-1844`): Desktop `0.0/0.15→#tldr`, `0.3→#act3Scrolly`, `0.5/0.7/0.85/0.96→#tables`, `1.0→#method`. Mobile `0.0→#tldr`, `0.35→#act4Scrolly`, `0.7→#tables`, `1.0→#method`.<br>*(Ghi chú UX nhỏ: trên `every-half-mplaza`, mục `#method` ở cuối trang chỉ tự sáng khi cuộn vào vùng `40px` cuối trang; các nút nhảy chương trên header smooth-scroll dài hơn `1.0s` trên `#act-stores`/`#method` nên kiểm tại `1.8s` mới dừng hẳn tại `elTop = 76` và highlight đúng `#act-stores`.)* |
| **5** | **`R-012` và `R-015` khớp giữa `rulings.json`, `rules.json`, và code** | **KHỚP** *(3 điểm lệch hành chính nhỏ)* | • **`R-012` (`rulings.json:149-160`, active):** quy định Lucide duy nhất, `chevron-*`, deprecated `arrow-down/left/right`. Khớp `icons.json:7,87-113,130-177` & `rubric-components-v1.md` (`carousel` dùng `chevron-*`). Quét code toàn bộ DS + 3 bài: **`0` hit** cho `arrow-down|arrow-left|arrow-right|▼|▾|▲|▸|▶`, **`0` UI `<svg>` thiếu `aria-hidden`**. *(Ghi chú nhỏ: chưa có rule `DS-Rxx` tự động riêng cho `R-012` trong `rules.json`.)*<br>• **`R-015` (`rulings.json:187-198`, active):** khớp `rules.json:180-191` (`DS-R15`, `ruling_id: "R-015"`). Khớp code: `essay.css:84` (`h1 { text-wrap: pretty; }`), đã xóa `.madlib-select` viền/glow hồng, `components.css:631` sửa `--fw-regular`, `8/8` thẻ `<select>` trên 3 bài có `data-ui-select` và nâng cấp thành `.ui-select-menu` runtime (`4/4` every-half, `2/2` highlands, `2/2` mplaza, 100% native `<select>` gắn `aria-hidden="true"`), `verify_design_system.py` chạy `DS-R15` PASS `15/15`, `verify_components_parity.py` test `.ui-select-menu` PASS.<br>• **3 điểm lệch/điểm mù nhỏ cần ghi nhận:** (a) `ontology/essays.json:7-9` vẫn ghi `"status": "migrated_14_of_14"` thay vì `15_of_15`; (b) `verify_design_system.py` ở `DS-R15` chưa quét biến thiếu trong chính `tokens.css`, chưa quét selector trùng trong `local.css` (chỉ quét `index.html class=`), và danh sách chặn chưa có `bp-tabs`, `.pill` rời hay `.tbl-nav`; (c) `DS-R15` bỏ qua `var(--*)` có fallback (hợp lý cho `--slider-pct`/`--progress-pct` do JS cập nhật, nhưng nên ghi rõ). |
| **6** | **Tiêu đề `h1` của `every-half-mplaza` (`text-wrap: pretty;`)** | **CẢI THIỆN RÕ, CÒN CHI TIẾT NHỎ** | Xác nhận `getComputedStyle(h1).textWrap === "pretty"` (`40px` desktop, `text-align: start`). Soi trực tiếp ảnh:<br>• **`desktop_1440_top.png` (3 dòng):** `"Quán cà phê đông giờ trưa chưa"` / `"chắc lời dày: tính ngược chi phí Every"` / `"Half mPlaza"` → cân đối, **`0` từ lẻ đơn**. *Lưu ý thẩm mỹ nhỏ:* cụm tên thương hiệu **`"Every"` / `"Half mPlaza"`** bị tách đôi giữa dòng 2 và dòng 3.<br>• **`mobile_390_top.png` (4 dòng):** `"Quán cà phê đông giờ"` / `"trưa chưa chắc lời dày:"` / `"tính ngược chi phí Every"` / `"Half mPlaza"` → **`0` từ lẻ đơn**, sạch; cùng ghi chú tách `"Every"` / `"Half mPlaza"` giữa dòng 3 và 4. Có thể thêm `&nbsp;` (`Every&nbsp;Half&nbsp;mPlaza`) nếu muốn giữ tên thương hiệu liền 1 dòng. |

---

## 4. Bằng chứng bổ sung (`git diff`, token mutation, ảnh Playwright)

- **Phạm vi `git diff` (kiểm soát file lõi):**
  - `case-study/_design-system/tokens.css`: **`0` diff** (hoàn toàn sạch).
  - `case-study/_design-system/essay.css`, `components.css`, `components.js`, `ontology/icons.json`, `ontology/rules.json`, `ontology/rulings.json`, `scripts/verify_design_system.py`, `scripts/verify_components_parity.py`: toàn bộ thay đổi khớp với `R-012` và `R-015` do `repo-owner` ký trong `rulings.json`.
  - `case-study/every-half/service-blueprint/`: **`0` diff**. `case-study/highlands-coffee/service-blueprint/`: untracked (`??`), ngoài phạm vi `R-001`.
  - Ranh giới thương hiệu (`R-002`): grep `#b22830`, `#8e1e24`, `#6e58a0`, `--plum`, `--terracotta`, `--sage`, `--c-espresso`, `--c-matcha`, `--c-amber`, `--c-forest` trên toàn bộ 3 `local.css` và 3 `app.js` → **`0` hit**.
- **Test đột biến token (`tokens.css` route override, không sửa file):** Thay `#000080`/`#10149f` → `#123456` và `#fb923c` → `#654321` → **cả 3 bài đổi 100% mã hex trong SVG** (`kept=[]`, `added=['#123456', '#654321']`).
- **Kiểm chứng `<text>` SVG, `line-height`, overflow, `R-010`, ảnh `loading="lazy"`:**
  - `svgText` toàn bộ dùng `Inter`, `0` nhãn `< 12px` (`every-half`: `24` text, `12px`/`32px`; `highlands-coffee`: `2` text, `12px`/`24px`; `every-half-mplaza`: `36` text, `12px`), `0` `font-size`/`font-family`/`style=` inline trong `app.js`.
  - Fallback `dsColor()` sạch: chỉ `'currentColor'` và `'transparent'`. `0` `rgb()`/`rgba()` trong cả 3 `local.css` và 3 `app.js`.
  - `line-height`: `prose p` & `.tldr-card__list li` = **`1.65`**, `.hero__deck` & `.chapter-nav__link` = **`1.5`** trên cả 3 bài.
  - `0` lỗi JS/console, `0` tràn ngang (`1440×900`, `1280×720`, `390×844`, `360×740`), `0` thanh màu nhấn 1 cạnh `>= 2px` (`stripes: []`), `100%` ảnh `1280×720` tải xong khi cuộn hết trang (`mix-blend-mode: multiply`), `0` từ lẻ đơn (`orphans_390: []`) trên H1/H2/`.hero__deck`.
- **Soi trực tiếp 6 ảnh (`/tmp/ds-check-v2/{every-half,highlands,mplaza}/{desktop_1440_top,mobile_390_top}.png`) bằng `read_file`:**
  - `every-half`: Hero đã căn trái đồng nhất hệ, header sticky gọn (`8` link ngang desktop, `Mục lục` chevron mobile), pill `Tóm tắt` active rõ. H1 3 dòng desktop / 4 dòng mobile sạch; tranh màu nước (`166 KB`, biên lệch tối đa `6/255` so với `#f9f9f9`) hòa nền tốt, không viền cứng.
  - `highlands-coffee`: Hero căn trái đồng nhất, header sticky gọn (`6` link desktop, `Mục lục` mobile), H1 4 dòng desktop / 6 dòng mobile cân đối, deck kết bằng `"mỗi tháng."` (`0` từ lẻ). Tranh màu nước có mask elip tan mềm (`max_diff = 10/255`); ghi chú dung lượng `385 KB` (đạt ngưỡng Stage 4 `<= 500 KB`, cao hơn mục tiêu `< 180 KB` cho ảnh Hero trong `illustration-style-guide.md`).
  - `every-half-mplaza`: Hero căn trái đồng nhất, header sticky gọn (`6` link desktop, `Mục lục` mobile), `hero__meta` xếp 3 dòng sạch `0` dấu `·` thừa. H1 `text-wrap: pretty` cân đối nhưng tách `"Every"`/`"Half mPlaza"`. Tranh màu nước (`160 KB`, biên lệch tối đa `12/255`, không mask elip) hòa nền giấy tốt, chỉ còn sắc kem rất mờ sát biên ở màn `1440px`, không viền chữ nhật cứng.

---

## 5. Chi tiết chấm điểm từng bài (Formative — mọi tiêu chí `< 4`)

### 5.1. `case-study/every-half/` — Tổng `3,40 / 4,00` (`ĐẠT`)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline `1` → After v1 `3` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* `case-study/every-half/local.css:319,328,356,365,769,827,921,995,1033` còn **`9` khai báo spacing px lẻ** (`margin-top: 2px`, `padding: 2px var(--sp-2)`, `margin-bottom: 2px`, `padding: 1px 4px`, `gap: 2px`); `local.css:278,423,436,468,482,488,541,675,704,727,788` còn **`11` giá trị `max-width: ...px` rời** (`340px`..`760px`) và `local.css:115` (`max-height: 215px`). *(Đổi lại, SVG `<text>` đã chuyển sạch sang CSS class Inter `12px`/`32px` và `dsColor()` sạch fallback.)*
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Quy đổi 9 khoảng cách `1px`/`2px`/`4px` về token `--sp-*` (hoặc giữ tối đa `var(--sp-1)` / `0`), đưa các `max-width` tái dùng về `--prose-max` / `--figure-max` trong `tokens.css`.
- **C2 — Component & Kiến trúc khung trang: `3 / 4`** *(Baseline `1` → After v1 `2` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* Đã xóa toàn bộ 5 nhóm class song song và `.bp-tab`, `.masthead__desktop-only`, nâng cấp `4/4` `<select>` lên `.ui-select-menu`, `scroll-spy` chạy chuẩn. Còn vài tinh chỉnh nhỏ giữ dưới mức scaffold 4: `local.css:226-241` còn mở rộng/ghi đè `.annot-btn` và `.annot-btn.data-pill--*`; `local.css:1183` ghi đè `.method-section { width: 100%; margin: var(--sp-10) auto var(--sp-6); }`; `index.html:1132` dùng `<aside class="method-section" id="method">` (khác `<section>` ở 2 bài còn lại); `index.html:796` còn lớp bọc `.bp-tabs`.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Đưa biến thể `.annot-btn.data-pill--*` (nếu dùng chung) lên `essay.css`, chuẩn hóa `#method` sang `<section>` đồng nhất 3 bài và bỏ ghi đè `margin`/`width` trên `.method-section` ở `local.css`.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `4 / 4`** *(Baseline `2` → After v1 `3` → After v2 `4`)*
  - Đạt đủ chuẩn: `local.css` tách gọn (`R-007`), `0` rò màu brand (`R-002`), `tokens.css` `0` diff, mọi chỉnh sửa thư viện chung đều khớp `R-012`/`R-015` đã ký trong `rulings.json`, `#method` (`index.html:1143`) công bố rõ `image-generator` trên Antigravity và tách khỏi số liệu thật. *(Ghi chú nhỏ không hạ điểm: `contracts/stage4-art.json` chưa có trường `generationTool` và `ontology/essays.json:7` còn ghi `migrated_14_of_14`.)*
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `4 / 4`** *(Baseline `3` → After v1 `2` → After v2 `4`)*
  - Đạt đủ chuẩn: `0` lỗi JS/console, `4/4` ảnh tải tốt (`166 KB` hero, biên lệch `6/255`), `0` tràn ngang (`1440`/`1280`/`390`/`360`), `0px` cắt nội bộ trên `17/17` step `1280×720`, `8/8` link header nhảy đúng không bị che trên Desktop & Mobile, `line-height` `1.65`/`1.5`, `0` từ lẻ đơn, `16` tương tác PASS. *(Ghi chú nhỏ: `tileH = 664px` vs `availH = 663px` lệch `1px <= 2px` do `--header-height: 56px` vs `57px` thực tế.)*

### 5.2. `case-study/highlands-coffee/` — Tổng `3,70 / 4,00` (`ĐẠT` · Cao nhất)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline `1` → After v1 `3` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* `case-study/highlands-coffee/local.css:513,520` còn `2` khai báo `gap: 4px;` gõ cứng (dù ngay phía trên tại `L506` đã dùng `gap: var(--sp-1);`), và `local.css:361` còn `max-width: 210px;` (`.sunburst-svg-wrap`). Mọi màu CSS/JS/SVG, font Inter (`12px`/`24px`), fallback `'currentColor'`, `--fw-regular`, và `DS-R01..15` đều sạch hoàn toàn.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Thay `gap: 4px;` ở `local.css:513,520` bằng `gap: var(--sp-1);` (và xem xét quy đổi `210px` nếu dùng token kích thước chart chung).
- **C2 — Component & Kiến trúc khung trang: `4 / 4`** *(Baseline `1` → After v1 `2` → After v2 `4`)*
  - Đạt chuẩn scaffold mẫu: `0` class song song, `0` class chết, `0` ghi đè component lõi trong `local.css` (chỉ có rule phòng vệ `.tldr-card, .disclaimer-box { width: 100%; }` tại `L26`), `0` HTML/JS inline `style=""`, `0` R-010 stripes, thẻ ngữ nghĩa chuẩn (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), `2/2` `<select>` nâng cấp `.ui-select-menu`, `scroll-spy` chuẩn Desktop & Mobile.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `4 / 4`** *(Baseline `1` → After v1 `3` → After v2 `4`)*
  - Đạt đủ chuẩn: gỡ sạch `#B22830` và biến brand cũ (`R-002`), `local.css` tách gọn (`R-007`), `tokens.css` `0` diff, sửa thư viện chung khớp `R-012`/`R-015`, cả `#method` (`index.html:608`) lẫn `contracts/stage4-art.json` đều ghi rõ `Antigravity image-generator (generate_image)`. *(Ghi chú nhỏ không hạ điểm: `ontology/essays.json:8` còn ghi `migrated_14_of_14`.)*
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `4 / 4`** *(Baseline `3` → After v1 `4` → After v2 `4`)*
  - Đạt đủ chuẩn: `0` lỗi JS/console, `3/3` ảnh tải tốt (`radial-gradient` mask mềm, biên lệch `10/255`), `0` tràn ngang (`1440`/`1280`/`390`/`360`), `0px` cắt nội bộ trên `11/11` step `1280×720` (`tileH = 664` vs `availH = 663`, lệch `1px <= 2px`), `6/6` link header rõ không bị che, `line-height` `1.65`/`1.5`, `0` từ lẻ đơn (`mỗi&nbsp;tháng.`), `10` tương tác PASS. *(Ghi chú thông tin: `assets/hero-highlands.jpg` nặng `385 KB`, đạt ngưỡng Stage 4 `<= 500 KB` nhưng cao hơn mục tiêu `< 180 KB` cho Hero trong style guide.)*

### 5.3. `case-study/every-half-mplaza/` — Tổng `3,20 / 4,00` (`ĐẠT`)

- **C1 — Nền tảng Token & Vật liệu UI: `3 / 4`** *(Baseline `1` → After v1 `3` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* `case-study/every-half-mplaza/local.css:416` còn `max-width: 1120px;` (`.tables-section`) gõ cứng thay vì tham chiếu token layout trong `tokens.css` (ví dụ `var(--container-max)`). *(Mọi spacing trong `local.css` đã `0` px lẻ, toàn bộ `36` SVG `<text>` dùng Inter `12px` qua CSS class, `dsColor()` sạch fallback.)*
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Thay `max-width: 1120px` tại `local.css:416` bằng token layout trong `tokens.css` (hoặc đề xuất thêm token `--tables-max` nếu cần giữ `1120px`).
- **C2 — Component & Kiến trúc khung trang: `3 / 4`** *(Baseline `1` → After v1 `3` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* Đã sửa `<section class="tile-wrapper">` cho `#act2Scrolly..#act4Scrolly`, đổi `.tbl-nav` sang `<nav>`, gỡ các block ghi đè `.madlib-select`/`.control-select`/`.receipt-tab`/`.method-box`, nâng cấp `2/2` `<select>` lên `.ui-select-menu`, `scroll-spy` hoạt động tốt. Còn vài điểm nhỏ giữ ở mức 3: `local.css:205-239` tự dựng nút pill `.tbl-nav-btn` gần giống `.receipt-tab`; `local.css:241` ghi đè `.annot-btn.is-active`; `index.html:66` dùng `<div class="tldr-card__head">...<span>` không có heading ngữ nghĩa (`h2`/`h3`); `index.html:48` `<main>` thiếu `id="top"`.
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Tái dùng `.receipt-tab` (hoặc biến thể trong `essay.css`) cho `.tbl-nav-btn`, thêm `<h2>`/`<h3>` ngữ nghĩa cho tiêu đề `#tldr` và `id="top"` cho `<main>`.
- **C3 — Quản trị Ontology, Ngoại lệ & Ranh giới Brand: `3 / 4`** *(Baseline `1` → After v1 `3` → After v2 `3`)*
  - *(a) Bằng chứng cụ thể (< 4):* `index.html:321` ghi *"(chưa ghi tên phiên bản mô hình cụ thể trong Stage 4 manifest)"* và `case-study/every-half-mplaza/contracts/stage4-art.json` đúng là **chưa có trường `generationTool` / tên công cụ hoặc model tạo tranh**, nên chưa thỏa điều khoản mức 4 của `rubric-v1.md` (*"#method công bố minh họa AI nêu cụ thể tên công cụ/model"*). *(Các phần khác đạt: `0` rò màu brand/cảm tính, `local.css` tách theo `R-007`, `tokens.css` `0` diff, sửa thư viện chung khớp `R-012`/`R-015`.)*
  - *(b) Hành động sửa ngắn nhất để lên mức 4:* Đối chiếu log Stage 4 gốc (**không tự đoán**), bổ sung `generationTool` vào `contracts/stage4-art.json` và cập nhật dòng công bố tại `index.html:321`.
- **C4 — Trải nghiệm đọc thật & Sẵn sàng dùng ngay: `4 / 4`** *(Baseline `3` → After v1 `2` → After v2 `4`)*
  - Đạt đủ chuẩn: `0` lỗi JS/console, `3/3` ảnh tải tốt (`160 KB` hero), `0` tràn ngang (`1440`/`1280`/`390`/`360`), `0px` cắt nội bộ trên `9/9` step `1280×720` (`tileH = 455..548px < availH = 663px`), **`6/6` link header nhảy rõ không bị che trên cả Desktop `1440×900` lẫn Mobile `390×844`** (`#act2Scrolly..#act4Scrolly` đạt `elTop = 76, hTop = 89 > hdrB = 61`), `line-height` `1.65`/`1.5`, `0` từ lẻ đơn (`[]`), `hero__meta` sạch `0` dấu `·` thừa, `12` tương tác PASS. *(Ghi chú thẩm mỹ nhỏ không hạ điểm: cụm `"Every"` / `"Half mPlaza"` bị tách dòng trong H1 trên cả Desktop và Mobile — dùng `&nbsp;` sẽ gọn hơn; ảnh hero chưa có mask elip nên biên lệch tối đa `12/255` hơi ấm nhẹ rất mờ trên màn `1440px` nhưng không có viền cứng.)*

---

## 6. Nợ nhỏ & Khuyến nghị bảo trì (không chặn publish)

1. **Cập nhật hành chính ontology:** Sửa `"status": "migrated_14_of_14"` → `"migrated_15_of_15"` trong `case-study/_design-system/ontology/essays.json:7-9`; bổ sung `generationTool` vào `contracts/stage4-art.json` của `every-half` (từ info đã có trên `index.html:1143`) và `every-half-mplaza` (chỉ khi xác minh được log gốc).
2. **Đồng bộ `--header-height` với chiều cao thực `57px`:** `tokens.css:146` khai báo `56px`, trong khi `header.masthead` có thêm `border-bottom: 1px` nên render `57px` — khiến `.viz-tile` trên `every-half` & `highlands-coffee` cao `664px` thay vì `663px` ở `1280×720`.
3. **Tinh chỉnh typographic & media tùy chọn:** Giữ liền tên thương hiệu `Every&nbsp;Half&nbsp;mPlaza` trong `h1` của `every-half-mplaza`; cân nhắc thêm `radial-gradient` mask cho ảnh hero `every-half`/`every-half-mplaza` như `highlands-coffee`, và nén thêm `assets/hero-highlands.jpg` (`385 KB` → `< 180 KB`).
4. **Hoàn thiện độ phủ validator tự động:**
   - Mở rộng `DS-R15` trong `verify_design_system.py` để kiểm thêm `tokens.css`, kiểm selector trùng trong `local.css`, và rà thêm `.tbl-nav`/`.bp-tabs`/`.pill` rời.
   - Xem xét bổ sung `DS-R16` kiểm tự động quy định `R-012` (cấm `arrow-down/left/right`, ký tự tam giác `▼/▾`, và icon `<svg>` thiếu `aria-hidden`).
   - *(Cần `repo-owner` nếu nâng cấp `tokens.css` hoặc thêm `DS-R16`.)*
