# Báo cáo Chấm chéo Độc lập — Bộ Component kiểu `shadcn/ui` (`new-york-v4`), Icon Lucide & Spacing Ontology

> **Ngày chấm:** `2026-12-21` · **Vai trò:** Checker độc lập (session sạch, không dùng lời tự giải trình của Maker)  
> **Rubric đối chiếu:** [rubric-components-v1.md](file:///Users/apple/fnb-business-analyze/case-study/_design-system/ontology/rubric-components-v1.md) (`v1.1`)  
> **Phạm vi chấm:** **Toàn bộ `61/61` component `new-york-v4`** — gồm `T1` (`9/9` DONE) + `T2` (`29/29` DONE) + `T3` (`16/16` DONE) + `5` vỏ CSS `T4` (`calendar`, `carousel`, `chart`, `message-scroller`, `resizable`) + `2` mục native HTML (`direction`, `form`).

---

## 1. Bảng điểm & Kết luận

| Tiêu chí | Trọng số | Điểm (`1..4`) | Quy đổi | Trạng thái |
| :--- | :---: | :---: | :---: | :---: |
| **CP1.** Khớp thông số hình học gốc `new-york-v4` | `30%` | **4** | `1.20` | ĐẠT |
| **CP2.** Token ngữ nghĩa, Trạng thái, Icon Lucide & Luật `R-010`/`R-011` | `25%` | **2** | `0.50` | **CHƯA ĐẠT (Liệt)** |
| **CP3.** Kết quả hiển thị thật trên Desktop & Mobile tiếng Việt | `25%` | **3** | `0.75` | ĐẠT |
| **CP4.** Trung thực kiến trúc, Nguồn gốc & Đồng bộ Ontology | `20%` | **4** | `0.80` | ĐẠT |
| **Tổng điểm (`0.30·CP1 + 0.25·CP2 + 0.25·CP3 + 0.20·CP4`)** | `100%` | — | **`3.25 / 4.00`** | — |
| **Điểm thấp nhất (`min`)** | — | **`2`** | — | **Ngưỡng Đạt: `min >= 3`** |

> **KẾT LUẬN: CHƯA ĐẠT (`3.25 / 4.00`, `min = 2` tại `CP2`).**  
> Nền tảng hình học (`CP1 = 4`), kiến trúc zero-build & đồng bộ ontology (`CP4 = 4`), và chất lượng hiển thị/tương tác Desktop & Mobile (`CP3 = 3`) đều rất vững. Tuy nhiên, kiểm tra độc lập các điểm mù của script phát hiện **3 lỗi thực tế ở `CP2`** (đặc biệt là 1 variant Alert có độ tương phản `< 4.5:1` và thiếu hoàn toàn trạng thái `:active` trong `components.css`) cùng **2 lỗi chạm nhẹ trên Mobile ở `CP3`**.

---

## 2. Tóm tắt Bằng chứng Kiểm tra Trực tiếp

1. **Zero-build & Cấu trúc thư mục:** Xác nhận `0` file `package.json`, `package-lock.json`, hoặc `node_modules` trong `case-study/_design-system/`.
2. **Script chuẩn (`verify_components_parity.py`):** Exit `0` — `56/56` phép đo `getComputedStyle` PASS (`0` hex rời, `0` thanh màu 1 cạnh `R-010`, `0` lỗi ontology, `0` mobile overflow). Ontology đồng bộ: `137 tokens | 11 textStyles | 10 spacing | 28 icons | 8 slots | 80 components (+2 native) | 14 rules | 14 rulings`.
3. **Kiểm tra tĩnh độc lập (CSS / JS / HTML / Ontology):**
   - `0` mã màu hex rời trong `components.css`, `storybook.css`, `components.js`.
   - `0` emoji thô trong `components.html`, `storybook.html`, `components.css`, `components.js`.
   - `0` viền dày 1 cạnh `>= 2px` (`R-010`) trong `components.css` và `storybook.css`.
   - `28/28` icon trong `ontology/icons.json` dùng chuẩn Lucide; `41/41` inline SVG trong `components.html` và `9/9` trong `storybook.html` có `viewBox="0 0 24 24"` và đủ `aria-hidden="true"` / `aria-label` (`R-012`).
   - Đủ `59/59` chú thích nguồn `registry/new-york-v4/ui/<name>.tsx` trong `components.css` (bao gồm `dialog.tsx, alert-dialog.tsx` tại dòng 1164) + `2` mục native HTML (`direction`, `form`) khai báo trung thực trong `ontology/components.json` (`nativeReplacements`).
   - **Điểm mù phát hiện:** `0` selector `:active` trong `components.css` (chỉ có `:hover` = 22, `:focus-visible` = 16, `:disabled` = 8).
4. **Kiểm tra Playwright mới (`1440×900`, `390×844`, `360×740`) & Soi ảnh trực tiếp (`read_file`):**
   - `0` `pageerror` và `0` `console.error` trên cả `components.html` và `storybook.html`.
   - `0` tràn ngang (`scrollWidth === innerWidth`) ở cả `1440px`, `390px`, và `360px` cho cả 2 trang.
   - `0` ô nhập (`input`, `select`, `textarea`) có `font-size < 16px` trên mobile.
   - Tương tác sống: `dropdown-menu`, `dialog`, `alert-dialog`, `sheet`, `drawer`, `combobox`, `menubar`, `sonner` đều mở/hiển thị đúng, `0` lỗi cắt mép viewport ngay cả ở `360×740`.
   - **Điểm mù phát hiện qua đo màu & soi ảnh:**
     - `.ui-alert--destructive` có tỷ lệ tương phản **`3.91:1`** (`< 4.5:1` WCAG AA).
     - Thẻ `<code>` trong phần giới thiệu `components.html` và `storybook.html` hiển thị bằng font monospace mặc định của trình duyệt thay vì `Inter` (`R-011`).
     - Trên mobile `390×844`, `.ui-tabs__trigger` cao **`38px`** và `.ui-input.u-num-body` (trong `.ui-input-group`) cao **`42px`** (`< 44px`).

---

## 3. Chi tiết Tiêu chí `< 4` & Cách sửa ngắn nhất

### 3.1 `CP2` — Điểm `2 / 4` *(CHƯA ĐẠT)*

1. **Tương phản `.ui-alert--destructive` dưới chuẩn WCAG AA (`< 4.5:1`)**
   - **(a) Bằng chứng:** [components.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/components.css#L410-L414) đặt `color: var(--destructive)` (`#e11d48`) trên nền `background-color: var(--c-data-rent-pill)` (`#ffe4e6`). Đo thực tế bằng `getComputedStyle` trên Playwright: **Expected `>= 4.50:1` (AA) · Actual `3.91:1` (FAIL)** cho tiêu đề và icon của `.ui-alert--destructive` *(các variant còn lại đều đạt `4.70:1` đến `17.93:1`)*.
   - **(b) Cách sửa ngắn nhất:** Đổi `color` của `.ui-alert--destructive` sang token đỏ đậm có tương phản `>= 7:1` trên nền `--c-data-rent-pill` (ví dụ `var(--c-data-rent-text)` hoặc `#9f1239` / Rose-800 trong `tokens.css`).

2. **Thiếu hoàn toàn trạng thái `:active` trong `components.css`**
   - **(a) Bằng chứng:** [components.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/components.css) có `0` rule `:active` (rubric `CP2` Mức 3 & 4 yêu cầu đủ `default/hover/focus-visible/active/disabled`).
   - **(b) Cách sửa ngắn nhất:** Bổ sung `:active:not(:disabled)` (ví dụ `transform: translateY(0.5px)` hoặc làm đậm nền nhẹ bằng token `--navy-950` / `--muted`) cho `.ui-btn`, `.ui-toggle`, `.ui-tabs__trigger`, `.ui-dropdown__item`, `.ui-pagination__link`.

3. **Thẻ `<code>` rơi về font monospace mặc định của trình duyệt (`R-011`)**
   - **(a) Bằng chứng:** Quan sát trực tiếp ảnh chụp Playwright `components-desktop-top.png`, `components-mobile-390-top.png`, và `storybook-desktop-1440-top.png` (vùng đoạn dẫn đầu trang): các thẻ `<code>` như `components.js`, `dropdown-menu`, `Inter`, `R-011` hiển thị bằng font monospace mặc định thay vì `Inter`.
   - **(b) Cách sửa ngắn nhất:** Thêm `code, pre, kbd, samp { font-family: var(--font-sans); font-variant-numeric: tabular-nums; }` vào `components.css` (hoặc `tokens.css` / `essay.css`).

---

### 3.2 `CP3` — Điểm `3 / 4` *(ĐẠT — còn 2 điểm nhỏ chưa lên 4)*

1. **Vùng chạm mobile của `.ui-tabs__trigger` và `.ui-input` trong `.ui-input-group` dưới `44px`**
   - **(a) Bằng chứng:** Đo `getBoundingClientRect().height` trên Playwright `390×844` tại `components.html`:
     - `.ui-tabs__trigger` (`"Hóa đơn POS"`, `"Hóa đơn VAT"`, `"Bảng giá quầy"`): **Expected `>= 44px` · Actual `38px`** (do `.ui-tabs__list` có `min-height: 44px` nhưng `padding: 3px` trên/dưới chiếm `6px`).
     - `.ui-input.u-num-body` bên trong `.ui-input-group`: **Expected `>= 44px` · Actual `42px`** (do viền `1px` trên/dưới của `.ui-input-group` chiếm `2px`).
   - **(b) Cách sửa ngắn nhất:** Trong `@media (max-width: 40em)` của [components.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/components.css), đặt `.ui-tabs__trigger { min-height: 44px; }` (để `.ui-tabs__list` tự giãn `height: auto`) và `.ui-input-group { min-height: 46px; }` hoặc `.ui-input-group .ui-input { min-height: 44px; }`.
