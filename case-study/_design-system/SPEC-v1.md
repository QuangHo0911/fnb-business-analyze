# Spec v1.0 — Visual Essay Design System & Ontology

> **Trạng thái:** Đã chốt hướng chính v1.0 (2026-12-21) — đã dựng `tokens.css`, `essay.css`, `ontology/` và `preview.html` để owner soi A/B letter-spacing (`-0.02em` vs `0em`).  
> **Đầu vào:** [baseline-evaluation-v1.md](baseline-evaluation-v1.md) · [rubric-v1.md](ontology/rubric-v1.md) · [rulings.json](ontology/rulings.json) (`R-001`..`R-009`) · [touch-typography-and-layout.md](../../knowledge/web-ui-ux-mobile-first/touch-typography-and-layout.md) · [typography-and-layout.md](file:///Users/apple/.gemini/config/plugins/design-os-vietnamese/skills/vn-design-system-ux/references/typography-and-layout.md)

---

## 0. Tóm tắt Mốc Baseline (`baseline-evaluation-v1.md`)

- **`every-half`:** `1,60 / 4,00` (`4/12` luật máy) — **CHƯA ĐẠT** (Liệt `C1=1`, `C2=1`, `C3=2`; `C4=3`).
- **`highlands-coffee`:** `1,40 / 4,00` (`4/12` luật máy) — **CHƯA ĐẠT** (Liệt `C1=1`, `C2=1`, `C3=1`; `C4=3`).
- **`every-half-mplaza`:** `1,40 / 4,00` (`3/12` luật máy) — **CHƯA ĐẠT** (Liệt `C1=1`, `C2=1`, `C3=1`; `C4=3`).
- **Điểm đau gốc:** Cả 3 bài đều hiển thị ổn (`C4=3`) nhưng ruột phân mảnh: tự khai báo `:root`, `192` hex CSS, `165` hex trong `app.js`, `213` dòng `font-size` rời, `8` `@media` px, `31` inline `style=""`, rò màu thương hiệu Stage 4 vào UI web (`#b22830`, `#6e58a0` + 10 màu cảm tính), và chưa có `nav.chapter-nav` nằm trong `header.masthead` sticky.

---

## 1. Hệ thống Màu (Tailwind Palette + Navy `#000080`)

### 1.1. Dải màu Navy Accent (`navy-50` → `navy-950`, nguồn `uicolors.app/generate/000080`)
> **Ghi chú:** Toàn bộ 11 nấc `50..950` dưới đây do `repo-owner` trích trực tiếp từ `https://uicolors.app/generate/000080`. Riêng `--c-brand-accent` vẫn khóa chính xác `#000080` theo `R-006` (đặt mẫu đối chiếu `#000080` cạnh `navy-900: #10149f` ngay trên `preview.html`).

| Token Tailwind | Hex | Tương phản trên `#f9f9f9` | Tương phản trên `#ffffff` | Chữ `#ffffff` trên nền này | Vai trò đề xuất |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `--navy-50` | `#e8efff` | `1,09:1` | `1,15:1` | — (`#171717`: `15,56:1`) | Nền nhấn cực nhẹ (callout/active row) |
| `--navy-100` | `#d5e1ff` | `1,24:1` | `1,31:1` | — (`#000080`: `12,23:1`) | Nền pill / thẻ highlight |
| `--navy-200` | `#b3c7ff` | `1,59:1` | `1,68:1` | — (`#171717`: `10,70:1`) | Viền nhẹ / hover tint |
| `--navy-300` | `#85a2ff` | `2,32:1` | `2,44:1` | — (`#171717`: `7,35:1`) | Viền nhấn / focus halo |
| `--navy-400` | `#556fff` | `3,91:1` | `4,11:1` | `4,11:1` *(chỉ dùng đồ họa)* | Minh họa biểu đồ phụ |
| `--navy-500` | `#2f40ff` | `6,05:1` | `6,37:1` | `6,37:1` (AA) | Trạng thái đồ họa trung tính |
| `--navy-600` | `#0c0dff` | `7,92:1` | `8,34:1` | `8,34:1` (AAA) | Link sáng / thanh tiến độ phụ |
| `--navy-700` | `#0603ff` | `8,09:1` | `8,52:1` | `8,52:1` (AAA) | Điểm nhấn đồ thị |
| `--navy-800` | `#0606cd` | `10,41:1` | `10,96:1` | `10,96:1` (AAA) | Hover link / active state |
| `--navy-900` | `#10149f` | `12,29:1` (AAA) | `12,94:1` (AAA) | `12,94:1` (AAA) | Dữ liệu `EBIT` / nấc `900` `uicolors.app` |
| `--navy-950` | `#06063b` | `18,18:1` (AAA) | `19,14:1` (AAA) | `19,14:1` (AAA) | Hover của nút Navy đặc |
| **`--c-brand-accent`** | **`#000080`** | **`15,21:1` (AAA)** | **`16,01:1` (AAA)** | **`16,01:1` (AAA)** | **Màu nhấn chính khóa chuẩn (`R-006`)** |

### 1.2. Màu Nền, Chữ & Viền (Tailwind `neutral` + Giấy ấm `#f9f9f9` & `#fffcee`)

| Token ngữ nghĩa | Nguồn Tailwind | Hex | Tương phản trên `#f9f9f9` | Vai trò |
| :--- | :--- | :---: | :---: | :--- |
| `--bg` | Giấy ấm khóa chuẩn | `#f9f9f9` | — | Nền toàn trang (giữ hòa tranh màu nước `multiply`) |
| `--surface` | `white` | `#ffffff` | `1,05:1` | Thẻ nội dung, khung `TL;DR`, card scrolly |
| `--surface-tint` | `neutral-100` | `#f5f5f5` | `1,04:1` | Nền phụ, header bảng, thanh control |
| `--paper-card` | The Pudding locked | `#fffcee` | — | Thẻ chứng từ/hóa đơn mẫu (`#171717` trên nó: `17,42:1`) |
| `--paper-border` | The Pudding locked | `#d8ce78` | — | Viền thẻ chứng từ mẫu |
| `--border-subtle` | `neutral-200` | `#e5e5e5` | — | Đường chia mảnh, viền card |
| `--border-strong` | `neutral-300` | `#d4d4d4` | — | Viền input, bảng, card mobile |
| `--ink` | `neutral-900` | `#171717` | `17,03:1` (AAA) | Chữ chính, tiêu đề |
| `--ink-soft` | `neutral-700` | `#404040` | `9,85:1` (AAA) | Chữ phụ, mô tả ngắn |
| `--ink-muted` | `neutral-600` | `#525252` | `7,42:1` (AAA) | Caption, nguồn, label nhỏ *(không dùng `neutral-500` vì sát mép `4,50:1`)* |

### 1.3. Bảng màu dữ liệu ngữ nghĩa cho biểu đồ (`R-008` — diệt `165` hex trong `app.js`)

| Nhóm dữ liệu | Token biểu đồ | Tailwind Fill | Hex | Token nền chữ (`pill`) | Tailwind Pill | Hex | `#171717` trên Pill |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: | :---: |
| Giá vốn (COGS) | `--c-data-cogs` | `orange-400` | `#fb923c` | `--c-data-cogs-pill` | `orange-100` | `#ffedd5` | `15,65:1` (AAA) |
| Nhân sự (Labor) | `--c-data-labor` | `emerald-500` | `#10b981` | `--c-data-labor-pill` | `emerald-100` | `#d1fae5` | `15,81:1` (AAA) |
| Mặt bằng (Rent) | `--c-data-rent` | `rose-600` | `#e11d48` | `--c-data-rent-pill` | `rose-100` | `#ffe4e6` | `14,93:1` (AAA) |
| Vận hành cửa hàng | `--c-data-opex` | `sky-500` | `#0ea5e9` | `--c-data-opex-pill` | `sky-100` | `#e0f2fe` | `15,62:1` (AAA) |
| Khấu hao (D&A) | `--c-data-da` | `slate-400` | `#94a3b8` | `--c-data-da-pill` | `slate-100` | `#f1f5f9` | `16,36:1` (AAA) |
| Chi phí HQ G&A | `--c-data-hq` | `violet-500` | `#8b5cf6` | `--c-data-hq-pill` | `violet-100` | `#ede9fe` | `15,10:1` (AAA) |
| Lợi nhuận (EBIT) | `--c-data-ebit` | `navy-900` | `#10149f` | `--c-data-ebit-pill` | `navy-100` | `#d5e1ff` | `13,70:1` (AAA) |
| Cảnh báo / Disclaimer | `--c-data-warn` | `amber-500` | `#f59e0b` | `--c-data-warn-pill` | `amber-100` | `#fef3c7` | `16,10:1` (AAA) |
| Nhấn tương tác (Pulse) | `--c-data-pulse` | `pink-500` | `#ec4899` | `--c-data-pulse-pill` | `pink-100` | `#fce7f3` | `15,25:1` (AAA) |

*(Màu thương hiệu trong `brand-visual-dna.md` tiếp tục chỉ phục vụ tranh màu nước — cấm đi vào CSS/JS web theo `R-002`.)*

---

## 2. Hệ thống Typography (`Inter` duy nhất · `√φ` làm tròn `4px` · `R-011`)

### 2.1. Thang `Inter` — Nửa tỉ lệ vàng (`√φ ≈ 1.272`) làm tròn bội số `4px`

| Bậc | Tỉ lệ vàng thô (`1.618`) → `4px` | Ghi chú | **Đã chốt `√φ ≈ 1.272` → `4px`** | Cỡ cuối |
| :--- | :--- | :--- | :--- | :---: |
| Caption / Label | `9,89px → 8px` | Vi phạm sàn `12px` | `12,58px → 12px` | **`12px`** (`0.75rem`) |
| Body / Input | `16px` | Sàn tránh iOS zoom | `16px` | **`16px`** (`1rem`) |
| Lead / Deck / H4 | *(thiếu)* | Nhảy `16 → 24` quá xa | `20,35px → 20px` | **`20px`** (`1.25rem`) |
| H3 (Tiêu đề thẻ) | `25,89px → 24px` | Đạt | `25,89px → 24px` | **`24px`** (`1.5rem`) |
| H2 (Tiêu đề hồi) | `41,89px → 40px` | Quá lớn trên mobile | `32,93px → 32px` | **`32px`** (`2rem`) |
| H1 (Tiêu đề bài) | `67,77px → 68px` | Quá lớn cho `390px` | `41,89px → 40px` *(mobile: `32px`)* | **`40px`** (`2.5rem`) |
| Display / KPI Hero | `109,66px → 108px` | Chỉ hợp poster | `53,28px → 52px` | **`52px`** (`3.25rem`) |

### 2.2. Số liệu tài chính & tag (`R-011` — đã xóa `JetBrains Mono`)

Toàn bộ số liệu tài chính, chứng từ mẫu, badge `[T1]/[T2]/[T3]` và header cột số dùng chung **`Inter`** (`--font-sans`) kèm `font-variant-numeric: tabular-nums` và `letter-spacing: 0em` để các cột số thẳng hàng tuyệt đối mà không tải thêm font thứ hai (`R-011` thay thế `R-009`).

### 2.3. Letter-spacing & Sàn `line-height` cho dấu chồng tiếng Việt

- **Heading (`H1–H3`, Display, `Inter`):** **`letter-spacing: -0.04em` (`-4%`)** — đã khóa.
- **Body (`16px`) & Caption (`12px`, `Inter`):** **`letter-spacing: 0em` (`0%`)** — **đã khóa** sau khi owner xem A/B (`0em` vs `-0.02em`) trên [preview.html](preview.html).
- **Sàn `line-height`:** Display/H1 **`1.20`** · H2 **`1.25`** · H3 **`1.30`** · UI/Control **`1.50`** · Body **`1.65`**. Headings dùng `text-wrap: balance`; đoạn văn dùng `text-wrap: pretty`.

---

## 3. Spacing, Radius, Breakpoints & Header có nút **"Mục lục"**

- **Spacing:** Bội số `4px` (`--sp-1: 4px` → `--sp-16: 64px`).
- **Radius:** `--r-sm: 4px`, `--r-md: 8px`, `--r-lg: 12px`, `--r-pill: 999px`.
- **Breakpoints (`R-005` — mobile-first, đơn vị `em`):** `< 40em` mobile 1 cột · `@media (min-width: 40em)` tablet/2 cột · `@media (min-width: 64em)` desktop scrollytelling (`400px` cột chữ + sticky chart).
- **Header sticky tích hợp nút "Mục lục" (`R-003`):** `header.masthead` dính trên đỉnh, bọc `details.toc-menu` → `nav.chapter-nav`. Mobile thu gọn thành nút **"Mục lục"** (`≥ 44px` vùng chạm) bấm xổ xuống, không tràn `360px`/`390px`. Desktop (`≥ 64em`) mở sẵn thành hàng ngang. Mọi `section[id]` có `scroll-margin-top: 76px`.

---

## 4. Kiến trúc Component (`essay.css`) & Tách `local.css` (`R-007`)

- **Slot bắt buộc (`ontology/slots.json`):** `#progress-bar` → `header.masthead` (chứa `details.toc-menu` + `nav.chapter-nav`) → `.hero` → `#tldr` → `#disclaimer` → `main section[id^="act-"]` → `#method` → `footer.site-footer`.
- **File `local.css` riêng từng bài (`R-007`):**
  - `every-half/local.css` (hóa đơn nhiệt, Sunburst, 47-store grid, 4 tầng roastery, lát cắt CX)
  - `highlands-coffee/local.css` (4 bánh răng kinh tế, so sánh biên gộp SKU, 1.117 quán + Cái Mép)
  - `every-half-mplaza/local.css` (giả lập hòa vốn, 5 bảng tính ngược)

---

## 5. Trạng thái triển khai & Việc còn lại để PASS `Rubric v1.0`

| Hạng mục | Trạng thái |
| :--- | :---: |
| 1. Ký `R-007`, `R-008`, `R-009` trong [rulings.json](ontology/rulings.json) | **XONG** |
| 2. Dựng [tokens.css](tokens.css), [essay.css](essay.css), [preview.css](preview.css), [preview.html](preview.html) (đã test Playwright `0` lỗi, `0` tràn `360px`/`390px`) | **XONG** |
| 3. Dựng [tokens.json](ontology/tokens.json), [slots.json](ontology/slots.json), [components.json](ontology/components.json) + [query_design_system.py](scripts/query_design_system.py) | **XONG** |
| 4. Owner chốt A/B `letter-spacing` (`0em`) & cấm thanh màu nhấn 1 cạnh (`R-010` / `DS-R13`) | **XONG** |
| 5. Cập nhật `verify_design_system.py` (`DS-R13` + `local.css`) & `verify_web_qa.py` (mở nút "Mục lục" mobile) | **XONG** |
| 6. Cập nhật mỏng `AGENTS.md`, `fnb-visual-essay-web-qa/SKILL.md`, `fnb-brand-visual-dna-art/SKILL.md`, `styles.base.css`, `init_fnb_case_study.mjs` | **XONG** |
| 7. Di trú 3 bài cũ (`every-half-mplaza` → `highlands-coffee` → `every-half`) + 3 lỗi nhỏ baseline (`mPlaza` AI model name & dấu `·`, `highlands-coffee` `\u00A0`) | Bước 5 |
| 8. Chạy lại AI Checker session mới sạch context → `after-evaluation-v1.md` đối chiếu `baseline-evaluation-v1.md` | Bước 6 |
