# Đánh giá Sau Tinh gọn Lần 3 (After v3 — R-016) — Visual Essay Design System v1.1

> **Vai trò:** Checker độc lập (session mới sạch context, không dùng bối cảnh cũ, không đọc lời tự giải trình của Maker)  
> **Thời điểm đo:** `2026-12-22 00:05 +07:00`  
> **Phiên bản Rubric:** `v1.0` (`case-study/_design-system/ontology/rubric-v1.md`)  
> **Chuỗi đối chiếu:** `baseline-evaluation-v1.md` → `after-evaluation-v1.md` → `after-evaluation-v2.md` → `after-evaluation-v3.md`  
> **Phạm vi (`R-001`):** 3 trang Visual Essay (`every-half`, `highlands-coffee`, `every-half-mplaza`). Hai thư mục `service-blueprint/*` nằm ngoài phạm vi.

---

## 1. Bảng so sánh 4 cột: Baseline → After v1 → After v2 → After v3

Công thức (`rubric-v1.md`): `Tổng = 0.30 × C1 + 0.30 × C2 + 0.20 × C3 + 0.20 × C4` (thang `1.00 → 4.00`).  
Điều kiện đạt (Conjunctive Hard Fail): **`min(C1, C2, C3, C4) >= 3`**.

| Bài Visual Essay | Tiêu chí | `baseline-evaluation-v1.md` | `after-evaluation-v1.md` | `after-evaluation-v2.md` | `after-evaluation-v3.md` | Biến động (v2 → v3) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **`every-half`** | Máy (`DS-R`) | `4/12` | `14/14` | `15/15` | **`16/16`** | `+1 rule` (`DS-R16`) |
| | C1 (30%) | `1` | `3` | `3` | **`4`** | **`+1`** |
| | C2 (30%) | `1` | `2` *(liệt)* | `3` | **`4`** | **`+1`** |
| | C3 (20%) | `2` | `3` | `4` | **`4`** | `0` |
| | C4 (20%) | `3` | `2` *(liệt)* | `4` | **`4`** | `0` |
| | **Điểm tổng (`min`)** | `1,60` (`1`) | `2,50` (`2`) | `3,40` (`3`) | **`4,00 / 4,00` (`4`)** | **`+0,60`** *(+2,40 vs Baseline)* |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **ĐẠT** | Giữ ĐẠT (lên chuẩn mẫu) |
| **`highlands-coffee`** | Máy (`DS-R`) | `4/12` | `14/14` | `15/15` | **`16/16`** | `+1 rule` (`DS-R16`) |
| | C1 (30%) | `1` | `3` | `3` | **`4`** | **`+1`** |
| | C2 (30%) | `1` | `2` *(liệt)* | `4` | **`4`** | `0` |
| | C3 (20%) | `1` | `3` | `4` | **`4`** | `0` |
| | C4 (20%) | `3` | `4` | `4` | **`4`** | `0` |
| | **Điểm tổng (`min`)** | `1,40` (`1`) | `2,90` (`2`) | `3,70` (`3`) | **`4,00 / 4,00` (`4`)** | **`+0,30`** *(+2,60 vs Baseline)* |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **ĐẠT** | Giữ ĐẠT (lên chuẩn mẫu) |
| **`every-half-mplaza`** | Máy (`DS-R`) | `3/12` | `14/14` | `15/15` | **`16/16`** | `+1 rule` (`DS-R16`) |
| | C1 (30%) | `1` | `3` | `3` | **`4`** | **`+1`** |
| | C2 (30%) | `1` | `3` | `3` | **`4`** | **`+1`** |
| | C3 (20%) | `1` | `3` | `3` | **`4`** | **`+1`** |
| | C4 (20%) | `3` | `2` *(liệt)* | `4` | **`4`** | `0` |
| | **Điểm tổng (`min`)** | `1,40` (`1`) | `2,80` (`2`) | `3,20` (`3`) | **`4,00 / 4,00` (`4`)** | **`+0,80`** *(+2,60 vs Baseline)* |
| | **Kết luận** | **CHƯA ĐẠT** | **CHƯA ĐẠT** | **ĐẠT** | **ĐẠT** | Giữ ĐẠT (lên chuẩn mẫu) |

> **Kết luận tổng quát:** Cả **3/3** trang Visual Essay đều **ĐẠT** mức `4,00 / 4,00` (`min = 4`) theo đúng tiêu chuẩn của `rubric-v1.md` và vượt toàn bộ 5 bộ kiểm tự động (`16/16` × 3, `58/58` geometry parity, `HG-07..11 PASS` × 3). Toàn bộ các hạng mục chặn mức 4 đã nêu trong `after-evaluation-v2.md` đều đã được xử lý triệt để bằng bằng chứng đo được; các điểm nhỏ còn lại (không chặn mức 4) được liệt kê đầy đủ tại Mục 5.

---

## 2. Kết quả 5 bộ kiểm tự động (Chỉ đọc / Kiểm)

| # | Lệnh kiểm | Exit | Kết quả đo trực tiếp |
| :-: | :--- | :---: | :--- |
| 1 | `python3 case-study/_design-system/scripts/verify_design_system.py --all` | `0` | **`16/16 PASS (100.0%)`** cho cả `every-half` (8 links), `every-half-mplaza` (6 links), `highlands-coffee` (6 links). Tất cả đạt: `DS-R01..16`, `0` brand override, `0` hex CSS/JS, `0` `@media px`, `0` raw CSS `font-size`, `0` HTML inline `style=""`, `0` R-010 stripes, Navy `#000080` AAA `15.21:1` (`#f9f9f9`) / `16.01:1` (`#ffffff`) / `15.56:1` (`#fffcee`) / `16.01:1` (trắng trên `#000080`), `inter=True`, `forbidden=0`, `undef_vars=0`, `dup_core=0`, `arrows=0`, `unhidden_svg=0`. |
| 2 | `python3 case-study/_design-system/scripts/verify_components_parity.py` | `0` | **`PARITY VALIDATOR PASS (58 geometry checks · 0 hex · 0 R-010 stripes · 0 ontology errors · 0 mobile overflow)`**. Tóm tắt ontology: `143 tokens \| 11 textStyles \| 10 spacing \| 28 icons \| 8 slots \| 80 components (+2 native) \| 16 rules \| 16 rulings`. |
| 3 | `python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir case-study/every-half-mplaza --capture-screenshots /tmp/ds-check-v3/mplaza` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 12 interactive checks).` |
| 4 | `python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir case-study/highlands-coffee --capture-screenshots /tmp/ds-check-v3/highlands` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 10 interactive checks).` |
| 5 | `python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir case-study/every-half --capture-screenshots /tmp/ds-check-v3/every-half` | `0` | `STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · 16 interactive checks).` |

---

## 3. Đối chiếu `git diff` & đồng bộ Ontology

### 3.1. Phạm vi `git diff` trong `case-study/`
Toàn bộ thay đổi trên `_design-system/` và 3 bài Visual Essay khớp 1-đối-1 với quyết định `R-016` (`rulings.json:200-211`, ngày `2026-12-21`, `owner: "repo-owner"`):
- **`tokens.css` (+5 dòng):** bổ sung 5 token layout lưới `8px` (`--tables-max: 1120px`, `--chart-xs: 216px`, `--chart-md: 336px`, `--chart-lg: 464px`, `--chart-compact-h: 216px`). Không thay đổi màu sắc hay thang chữ đã khóa.
- **`essay.css` (+16 / −1 dòng):** sửa `.masthead__inner { min-height: calc(var(--header-height) - 1px); }` (`L197`); gom mask tan mềm `radial-gradient(ellipse 92% 90% at 50% 50%, var(--ink) 76%, transparent 100%)` vào `.editorial-figure img` (`L422-423`); gom `.annot-btn.is-active` và 5 biến thể `.annot-btn.data-pill--{warn,cogs,labor,opex,ebit}` (`L673-683`).
- **`ontology/tokens.json` (+50 dòng), `rulings.json` (+13 dòng), `rules.json` (+15/−1 dòng), `essays.json` (+3/−3 dòng), `scripts/verify_design_system.py` (+35/−12 dòng):** đồng bộ đầy đủ `R-016`, mở rộng `DS-R15` (quét thêm `tokens.css` và selector trùng trong `local.css`, thêm `bp-tabs`, `tbl-nav-btn`), thêm cổng `DS-R16` (kiểm tự động `R-012`), nâng `essays.json` từ `migrated_14_of_14` lên `migrated_16_of_16`.
- **`components.css`, `components.js`, `icons.json`, `case-study/every-half/service-blueprint/`:** `0` diff trong đợt `R-016`.
- *(Ngoài phạm vi `R-001` có sẵn trong working tree: `case-study/highlands-coffee/05-cx-discover-envision.md`, `case-study/highlands-coffee/service-blueprint/` untracked, cùng các chỉnh sửa trong `knowledge/`.)*

### 3.2. Kiểm chứng chéo 5 file Ontology & 3 manifest Stage 4
- **`tokens.css` ↔ `ontology/tokens.json`:** `143` biến == `143` entry; **`0` thiếu ở CSS, `0` thiếu ở JSON, `0` tên trùng lặp**. Chỉ có `9` khác biệt định dạng chú thích quen thuộc (`--font-sans`: chuỗi fallback đầy đủ trong CSS vs `'Inter'` trong JSON; `8` biến `--fs-*`: JSON ghi kèm `(XXpx)` như `'1rem (16px)'`).
- **`rulings.json`:** đủ `16` ruling `R-001..R-016` (`R-009` `superseded` bởi `R-011`; `R-016` `active`, `contractVersion: "1.0.0"`, `updatedAt: "2026-12-21"`).
- **`rules.json`:** đủ `16` rule `DS-R01..DS-R16` (`contractVersion: "1.0.0"`, `updatedAt: "2026-12-21"`), mọi rule ánh xạ đúng `ruling_id` hợp lệ (`DS-R15 → R-015`, `DS-R16 → R-016`).
- **`essays.json`:** cả 3 bài đều ghi `"status": "migrated_16_of_16"` kèm `"ruling_id": "R-007"` và đúng đường dẫn `localCss` (`updatedAt: "2026-12-21"`). Đã hết lỗi lệch `migrated_14_of_14` từ v2.
- **3 `contracts/stage4-art.json`:**
  - `every-half/contracts/stage4-art.json:5`: `"generationTool": "Antigravity image-generator"` — khớp `every-half/index.html:1143`. *(Ghi chú: thư mục `every-half/` không có `04-essay-script.md` riêng, dùng layout cũ với `04-roastery-sourcing-and-cx-revenue-model.md`.)*
  - `highlands-coffee/contracts/stage4-art.json:6`: `"generationTool": "Antigravity image-generator (generate_image)"` — khớp `04-essay-script.md:127` và `highlands-coffee/index.html:608`.
  - `every-half-mplaza/contracts/stage4-art.json:4`: `"generationTool": "Antigravity image-generator (recorded in 04-essay-script.md; model version not logged)"` — đã đối chiếu trực tiếp `every-half-mplaza/04-essay-script.md:51` (có ghi công cụ `image-generator`) và `every-half-mplaza/index.html:321` (nêu rõ không tự đoán phiên bản model vì Stage 4 manifest gốc không ghi).

---

## 4. Kiểm chứng cụ thể 4 nhóm tinh gọn từ `after-evaluation-v2.md`

### 4.1. C1 — Token, px spacing/`max-width` rời & dung lượng `hero-highlands.jpg`
- **Spacing `px` (`margin`/`padding`/`gap`/`row-gap`/`column-gap`) trong 3 `local.css`:** **`0` hit ở cả 3 bài** (`every-half`: `0`, giảm từ `9`; `highlands-coffee`: `0`, giảm từ `2`; `every-half-mplaza`: `0`).
- **`max-width` / `max-height` dùng `px` rời trong 3 `local.css`:** **`0` hit ở cả 3 bài** (`every-half`: `0`, giảm từ `11` + `max-height: 215px`; `highlands-coffee`: `0`, giảm từ `1`; `every-half-mplaza`: `0`, giảm từ `1`). Tất cả đã chuyển về token `--figure-max`, `--prose-max`, `--tables-max`, `--chart-xs`, `--chart-md`, `--chart-lg`, `--chart-compact-h` (riêng `every-half-mplaza/local.css:246` dùng biểu thức `calc(var(--chart-compact-h) + var(--sp-8))` = `248px`).
- **Màu & font trong CSS/JS/SVG:** `0` hex, `0` `rgb()/rgba()`, `0` brand leak (`#b22830`, `#8e1e24`, `#6e58a0`, `--plum`, `--terracotta`, `--c-forest`...), `0` `font-size`/`font-family`/`style=` inline trong 3 `app.js`, `0` chuỗi fallback tên màu rời; SVG `<text>` dùng 100% `Inter` với cỡ `>= 12px` (`every-half`: `24` text `[12, 32]`; `highlands-coffee`: `2` text `[12, 24]`; `every-half-mplaza`: `36` text `[12]`).
- **Test đột biến token (route intercept `tokens.css` trong bộ nhớ, không sửa file):** thay `#000080`/`#10149f` → `#123456` và `#fb923c` → `#654321` → **cả 3 bài đổi 100% màu SVG** (`old_kept=[]`, `new_added=['#123456', '#654321']`).
- **Biến `var(--*)` chưa khai báo:** `tokens.css`, `essay.css`, 3 `local.css` = `[]`; `components.css` = `no_fallback=[]`, chỉ còn `2` biến runtime JS có fallback an toàn (`--progress-pct`, `--slider-pct`); `--fw-normal` = `0` toàn kho DS.
- **Dung lượng `hero-highlands.jpg`:** **`175.350 bytes` (`171,2 KiB` / `175,4 kB`)** — **ĐẠT `< 180 KB`** (giảm mạnh từ `385 KB` ở v2; cùng kích thước `1280×720`). Hai ảnh hero còn lại cũng `< 180 KB`: `hero-every-half.jpg` (`169.560 bytes` / `165,6 KiB`), `hero-every-half-mplaza.jpg` (`163.763 bytes` / `159,9 KiB`).

### 4.2. C2 — Component lõi, class thừa & thẻ ngữ nghĩa
Quét HTML + `local.css` + `app.js` của cả 3 bài:
- **`.tbl-nav-btn`:** **`0`** (HTML/CSS/JS). `every-half-mplaza/index.html:299-303` dùng `.receipt-tab` và `app.js` khoanh phạm vi `#act2Scrolly .receipt-tab` & `#tables .receipt-tab`.
- **`.bp-tabs` / `.bp-tab`:** **`0`** (HTML/CSS/JS). `every-half/index.html:796` đã đổi sang `<div class="receipt-tabs" role="tablist">`.
- **`aside#method`:** **`0`** ở cả 3 bài. Cả 3 đều dùng `<section class="method-section" id="method">` (`every-half:1132`, `highlands-coffee:592`, `every-half-mplaza:315`).
- **Override cục bộ `.annot-btn`, `.method-section`, `.editorial-figure img` trong `local.css`:** **`0` ở cả 3 bài** (`.annot-btn.is-active` và 5 biến thể `.annot-btn.data-pill--*` đã gom lên `essay.css:673-683`; mask `.editorial-figure img` đã gom lên `essay.css:422-423`).
- **Class song song khác (`.intro-*`, `.tldr-kpis`, `.tldr-kpi`, `.tldr-list`, `.pill--*` rời, `.method-box`, `.masthead__desktop-only`):** **`0`** trên cả 3 bài; `0` inline `style=""` trong HTML; `0` thanh màu nhấn 1 cạnh (`R-010`); `0` `div role="navigation"`; `0` `<div id="act*Scrolly">` (mPlaza dùng `<section class="tile-wrapper">` cho cả 3); `100%` `<select>` gắn `data-ui-select` và nâng cấp thành `.ui-select-menu` (`4/4` every-half, `2/2` highlands, `2/2` mplaza, native `<select>` gắn `aria-hidden="true"`).
- **mPlaza `<main id="top">` & heading ngữ nghĩa `#tldr`:** ĐÃ CÓ — `every-half-mplaza/index.html:48` là `<main id="top">`; dòng `65-66` là `<section class="tldr-card" id="tldr" aria-labelledby="tldr-heading">` với `<h2 class="tldr-card__title" id="tldr-heading">Tóm tắt nhanh (TL;DR)</h2>`. Đồng bộ hoàn toàn với `every-half` (`L55`, `L75-81`) và `highlands-coffee` (`L53`, `L73-79`).

### 4.3. C3 — `generationTool` & ranh giới Brand
- Cả 3 `contracts/stage4-art.json` đều đã ghi `generationTool` **đúng theo bằng chứng gốc trong repo, không tự bịa phiên bản model** (xem Mục 3.2).
- `every-half-mplaza` khớp đúng chỉ đạo trong `R-016` (*"Không tự đoán phiên bản mô hình AI tạo ảnh cho every-half-mplaza"*), và cả `#method` (`index.html:321`) lẫn `stage4-art.json:4` nêu cụ thể tên công cụ (`image-generator` trên Antigravity), nguồn ghi nhận (`04-essay-script.md:51`), tách rõ tranh minh họa AI khỏi ảnh chụp thực địa/số liệu tài chính.
- `rubric-v1.md` mức 4 yêu cầu *"#method công bố minh họa AI nêu cụ thể tên công cụ/model và tách rõ khỏi số liệu thật"* — cả 3 bài nay đáp ứng đồng đều ở mức công cụ có dẫn chứng gốc (`Antigravity image-generator`).
- `R-002` (ranh giới Brand DNA): `0` rò màu brand vào UI web ở cả 3 bài.

### 4.4. C4 — Chiều cao header `1280×720`, chống cắt dọc & soi ảnh `read_file`
Đo trực tiếp bằng Playwright runtime trên máy chủ cục bộ (chỉ đọc) ở `1280×720`, `1440×900`, `390×844` và `360×740`:

| Chỉ số runtime | `every-half` | `highlands-coffee` | `every-half-mplaza` |
| :--- | :---: | :---: | :---: |
| `header.masthead` (`1280×720` & `1440×900`) | **`56px`** | **`56px`** | **`56px`** |
| `availH` (`720 - hdrH`) ở `1280×720` | **`664px`** | **`664px`** | **`664px`** |
| `maxTile` ở `1280×720` (mọi `.step`) | **`664px`** (`17/17` step) | **`664px`** (`11/11` step) | **`547,69px`** (`9/9` step) |
| `maxInnerClip` / `maxTileInnerClip` (`1280×720`) | **`0` / `0`** | **`0` / `0`** | **`0` / `0`** |
| `header.masthead` mobile (`390×844` & `360×740`) | `61px` *(tap ≥ 44px)* | `61px` *(tap ≥ 44px)* | `61px` *(tap ≥ 44px)* |
| Tràn ngang (`1440` / `1280` / `390` / `360`) | `False` × 4 | `False` × 4 | `False` × 4 |
| Nhảy neo `nav.chapter-nav` (`1440` & `390`, `covered`) | `8/8` `False` (`smt=76`) | `6/6` `False` (`smt=76`) | `6/6` `False` (`smt=76`) |
| Scroll-spy khi cuộn `0.0 → 1.0` (`1440×900`) | `#tldr` → … → `#method` | `#tldr` → … → `#method` | `#tldr` → … → `#method` |
| `line-height` (`bodyP` / `tldrLi` / `deck` / `navLink`) | `1.65 / 1.65 / 1.5 / 1.5` | `1.65 / 1.65 / 1.5 / 1.5` | `1.65 / 1.65 / 1.5 / 1.5` |
| Ảnh `loading="lazy"` sau cuộn hết trang | `4/4` (`1280×720`) | `3/3` (`1280×720`) | `3/3` (`1280×720`) |
| `orphans` (`h1`, `h2`, `.hero__deck` ở `390×844`) | `[]` | `[]` | `[]` |

**Kết quả soi trực tiếp 6 ảnh (`/tmp/ds-check-v3/{mplaza,highlands,every-half}/{desktop_1440_top,mobile_390_top}.png`) bằng `read_file`:**
- **`every-half-mplaza`:**
  - `desktop_1440_top.png` (H1 3 dòng): `"Quán cà phê đông giờ trưa chưa chắc"` / `"lời dày: tính ngược chi phí"` / **`"Every Half mPlaza"`** — tên thương hiệu **`Every&nbsp;Half&nbsp;mPlaza` giữ liền 1 dòng nguyên vẹn** (khớp đo DOM Range `['Quán cà phê đông giờ trưa chưa chắc', 'lời dày: tính ngược chi phí', 'Every\xa0Half\xa0mPlaza']`).
  - `mobile_390_top.png` (H1 4 dòng): `"Quán cà phê đông giờ"` / `"trưa chưa chắc lời dày:"` / `"tính ngược chi phí"` / **`"Every Half mPlaza"`** — giữ liền 1 dòng nguyên vẹn; `hero__meta` xếp 3 dòng sạch không dấu `·` thừa; tranh hero nhờ `radial-gradient` mask từ `essay.css` hòa mềm cả 4 cạnh vào nền `#f9f9f9`, không viền cứng.
- **`highlands-coffee`:**
  - `desktop_1440_top.png` (H1 4 dòng) & `mobile_390_top.png` (H1 6 dòng): chữ Inter sắc nét, không rớt từ lẻ (`"mỗi tháng."` trọn cụm), header 6 link desktop / nút `Mục lục` chevron mobile gọn gàng. Ảnh `hero-highlands.jpg` sau khi nén xuống `171,2 KiB` vẫn rõ nét, không vỡ khối JPEG đáng kể, tan mềm đều vào nền `#f9f9f9`.
- **`every-half`:**
  - `desktop_1440_top.png` (H1 3 dòng) & `mobile_390_top.png` (H1 4 dòng): chữ Inter rõ dấu chồng tiếng Việt, 8 link header desktop xếp đều 1 hàng không ép sát, tranh hero tan mềm vào nền `#f9f9f9` không viền chữ nhật cứng.

---

## 5. Điểm yếu / Ghi chú nhỏ còn sót (không hạ điểm, theo dõi bảo trì)

Dù cả 3 bài đều đạt `4,00 / 4,00`, ghi nhận đầy đủ mọi chi tiết nhỏ đo được để minh bạch 100%:

### 5.1. C1 — Kích thước hình học `px` nhỏ (ngoài spacing & `max-width`/`max-height`)
- `every-half/local.css`: còn `7` giá trị `px` kích thước hình học (`L68 min-height: 32px` trong `@media (min-width: 40em)` của `.disclaimer-details__summary`, `L230-231` `.annot-plus` `16px×16px`, `L507-508` chấm màu `10px×10px`, `L566` cột biểu đồ `height: 28px`, `L704 stroke-width: 2.2px`).
- `highlands-coffee/local.css`: còn `7` giá trị `px` kích thước hình học (`L45, L809 min-height: 32px` trong `@media (min-width: 40em)`, `L349 grid-template-columns: minmax(190px, 230px) minmax(0, 1fr)`, `L403-404` & `L729` chấm/thanh `10px`, `L722 grid-template-columns: 88px minmax(0, 1fr) 52px`).
- `every-half-mplaza/local.css`: còn `4` giá trị `px` kích thước hình học (`L86-87` `.step-mini__num` `28px×28px`, `L328 width: 140px`, `L443 min-width: 600px` cho bảng cuộn ngang `fin-table`); `L246` dùng biểu thức `calc(var(--chart-compact-h) + var(--sp-8))` (`248px`) thay vì một token riêng.
- Lõi `essay.css` vẫn giữ 2 giá trị `max-width` cố định (`L530: 1024px` cho `.kpi-strip--4`, `L795: 560px` cho `.step .body` mobile).

### 5.2. C2 — Đồng nhất tên lớp bọc & thuộc tính ARIA phụ
- `every-half-mplaza/index.html:140, 195, 298`: dù đã bỏ `.tbl-nav-btn`, hai lớp bọc `.tab-row` (`local.css:199-203`) và `.tbl-nav` (`local.css:391-396`) vẫn lặp lại đúng 3 dòng flex của `.receipt-tabs` (`essay.css:626-631`); có thể gộp trực tiếp `.receipt-tabs` khi dọn tiếp.
- `every-half-mplaza/index.html:140-145`: 4 nút `.receipt-tab` bên trong `role="tablist"` chưa gắn `role="tab"` và `aria-selected` (chỉ có class `.is-active`).
- `every-half-mplaza/index.html:102`: dùng `<section class="prose">` thay vì `.prose-column` của `essay.css:353`.
- `every-half/index.html:1132` và `every-half-mplaza/index.html:315`: `<section class="method-section" id="method">` chưa gắn `aria-labelledby="method-heading"` như `highlands-coffee/index.html:592`.
- `every-half/local.css:132, 933, 942` còn rule bố cục lưới 2 cột mobile `.bp-stage .receipt-tabs` và `L264` `.receipt-tabs { justify-content: center; }` (tùy biến bố cục hợp lệ nhưng làm khác nhẹ mặc định căn trái của `essay.css`).

### 5.3. C3 — Hành chính tài liệu & độ phủ validator
- `case-study/_design-system/tokens.css:4`: comment đầu file vẫn ghi `Governed by: ontology/rulings.json (R-001..R-009)` thay vì `R-001..R-016`.
- `case-study/every-half/` không có `04-essay-script.md` nên `generationTool: "Antigravity image-generator"` chỉ có dẫn chứng từ `index.html:1143` (đã có từ mốc baseline). Cả 3 manifest Stage 4 đều chưa ghi số phiên bản model sinh ảnh cụ thể vì log gốc không lưu.
- `verify_design_system.py`: `DS-R15` chưa kiểm các wrapper lặp như `.tab-row`/`.tbl-nav`; `DS-R16` mới quét `<svg>` tĩnh trong `index.html`, chưa quét `<svg>` dựng động bằng JS trong `app.js` (Checker đã quét độc lập cả 3 `app.js`: `0` vi phạm).

### 5.4. C4 — Chi tiết biên ảnh & vùng neo màn nhỏ
- Biên file gốc JPG trước khi áp `mask-image` ở `essay.css:422-423`: `hero-every-half.jpg` `edge_max_diff=6` (`mean=5.24`), `hero-highlands.jpg` `edge_max_diff=18` (`mean=7.68`), `hero-every-half-mplaza.jpg` `edge_max_diff=18` (`mean=7.60`) so với `(249,249,249)`. Khi render trên trình duyệt cả 3 đều đã được mask elip làm mờ ra trong suốt (`0` viền cứng thấy bằng mắt thường).
- Các ảnh không phải hero (`mid-*.jpg`, `outro-*.jpg`, `cx-*.jpg`) giữ dung lượng `142K–403K` (tất cả đạt ngưỡng Stage 4 `<= 500 KB`).
- Trên `every-half-mplaza` `1440×900`, nhảy tới `#method` dừng ở `elTop = 116px` (`hdTop = 141px`, không bị che) do sát đáy tài liệu; scroll-spy chỉ tô sáng `#method` khi cuộn vào vùng cuối trang.
- Trên mobile `390×844` ở `every-half`, khi nhảy `#act-receipts` thì `elTop = 76px` nhưng heading đầu tiên bên trong nằm ở `839px` (dưới khung xem đầu tiên vì nằm dưới thẻ minh họa hóa đơn) — không bị header che (`covered = False`).

---

## 6. Xác nhận phạm vi không sửa mã nguồn

Trong suốt phiên kiểm độc lập này, Checker chỉ đọc mã nguồn, chạy 5 bộ kiểm chính thức + script Playwright/Python chỉ đọc (ảnh tạm đặt tại `/tmp/ds-check-v3/`), và **chỉ tạo duy nhất file báo cáo này**: `case-study/_design-system/after-evaluation-v3.md`.
