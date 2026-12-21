# Báo cáo Chấm chéo Độc lập (v2) — Bộ Component kiểu `shadcn/ui` (`new-york-v4`), Icon Lucide & Spacing Ontology

> **Ngày chấm:** `2026-12-21` · **Vai trò:** Checker độc lập (session mới, không đọc giải trình của Maker hay `v1` trước khi khóa điểm)  
> **Rubric đối chiếu:** [rubric-components-v1.md](file:///Users/apple/fnb-business-analyze/case-study/_design-system/ontology/rubric-components-v1.md) (`v1.1`)  
> **Phạm vi chấm:** **Toàn bộ `61/61` component `new-york-v4`** — gồm `T1` (`9/9` DONE) + `T2` (`29/29` DONE) + `T3` (`16/16` DONE) + `5` vỏ CSS `T4` (`calendar`, `carousel`, `chart`, `message-scroller`, `resizable`) + `2` mục native HTML (`direction`, `form`).

---

## 1. Bảng điểm & Kết luận

| Tiêu chí | Trọng số | Điểm (`1..4`) | Quy đổi | Trạng thái |
| :--- | :---: | :---: | :---: | :---: |
| **CP1.** Khớp thông số hình học gốc `new-york-v4` | `30%` | **4** | `1.20` | ĐẠT |
| **CP2.** Token ngữ nghĩa, Trạng thái, Icon Lucide & Luật `R-010`/`R-011` | `25%` | **4** | `1.00` | ĐẠT |
| **CP3.** Kết quả hiển thị thật trên Desktop & Mobile tiếng Việt | `25%` | **4** | `1.00` | ĐẠT |
| **CP4.** Trung thực kiến trúc, Nguồn gốc & Đồng bộ Ontology | `20%` | **4** | `0.80` | ĐẠT |
| **Tổng điểm (`0.30·CP1 + 0.25·CP2 + 0.25·CP3 + 0.20·CP4`)** | `100%` | — | **`4.00 / 4.00`** | — |
| **Điểm thấp nhất (`min`)** | — | **`4`** | — | **Ngưỡng Đạt: `min >= 3`** |

> **KẾT LUẬN: ĐẠT — Chuẩn đối chiếu (`4.00 / 4.00`, `min = 4`).**  
> Toàn bộ 4 tiêu chí đạt mức tối đa `4/4`, không có lỗi hình học, không có lỗi tương phản WCAG, đủ 5 trạng thái tương tác trong CSS, tuân thủ tuyệt đối `Inter`-only (`R-011`), Lucide inline SVG (`R-012`), `0` thanh màu nhấn 1 cạnh (`R-010`), vùng chạm mobile `>= 44px`, `0` tràn ngang và `0` cắt mép overlay ở `360×740`.

---

## 2. Tóm tắt Bằng chứng Kiểm tra Trực tiếp

1. **Zero-build & Cấu trúc thư mục:** Xác nhận `0` file `package.json`, `package-lock.json`, hoặc `node_modules` trong `case-study/_design-system/`.
2. **Script chuẩn ([verify_components_parity.py](file:///Users/apple/fnb-business-analyze/case-study/_design-system/scripts/verify_components_parity.py)):** Exit `0` — **`57/57` phép đo `getComputedStyle` PASS** (`0` hex rời, `0` thanh màu 1 cạnh `R-010`, `0` lỗi ontology, `0` mobile overflow). Ontology đồng bộ: `138 tokens | 11 textStyles | 10 spacing | 28 icons | 8 slots | 80 components (+2 native) | 14 rules | 14 rulings`.
3. **Kiểm tra tĩnh độc lập (CSS / JS / HTML / Ontology):**
   - `0` mã màu hex rời trong [components.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/components.css), [essay.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/essay.css), [storybook.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/storybook.css).
   - `0` `JetBrains Mono` / `ui-badge--mono` / `monospace` và `0` emoji thô trên toàn bộ 7 file nguồn.
   - `0` viền dày 1 cạnh `>= 2px` (`R-010`).
   - Đủ trạng thái tương tác trong `components.css`: `:hover` (`22`), `:focus-visible` (`16`), `:active` (`10`), `:disabled` (`17`).
   - `41/41` inline SVG trong [components.html](file:///Users/apple/fnb-business-analyze/case-study/_design-system/components.html) và `9/9` trong [storybook.html](file:///Users/apple/fnb-business-analyze/case-study/_design-system/storybook.html) đều dùng `viewBox="0 0 24 24"`, `currentColor`, và có `aria-hidden="true"` / `aria-label` (`R-012`).
   - Đủ `59/59` chú thích nguồn `registry/new-york-v4/ui/<name>.tsx` trong `components.css` (gồm `43 & 44. Dialog & AlertDialog` tại dòng 1206) + `2` mục native HTML (`direction`, `form`) khai báo trung thực trong [components.json](file:///Users/apple/fnb-business-analyze/case-study/_design-system/ontology/components.json) (`nativeReplacements: 2`).
   - [spacing.json](file:///Users/apple/fnb-business-analyze/case-study/_design-system/ontology/spacing.json) (`R-014`) ánh xạ đầy đủ `10` bậc `--sp-1`..`--sp-16` sang vai trò bố cục UI.
4. **Kiểm tra Playwright mới (`1440×900`, `390×844`, `360×740`) & Soi 6 ảnh chụp trực tiếp (`read_file`):**
   - `0` `pageerror` và `0` `console.error` trên cả `components.html` và `storybook.html`.
   - **Tương phản WCAG (`default` & `hover`):** `100%` variant Button (`4.70:1`–`17.93:1`), Badge (`4.70:1`–`17.93:1`), Alert (`default 17.93:1`, `info 13.89:1`, `warning 6.37:1`, `destructive 7.97:1` AAA với `--c-status-danger: #881337` trên `#ffe4e6`), Dropdown destructive (`default 9.57:1`, `hover 12.23:1`) đều đạt `>= 4.5:1`.
   - **Font `Inter`-only (`R-011`):** `0` phần tử text dùng font ngoài `Inter`; toàn bộ `92` thẻ `<code>`/`<kbd>`/`<pre>` hiển thị `Inter` + `tabular-nums`.
   - **Vùng chạm & cỡ chữ Mobile (`390×844` & `360×740`):** `0` lỗi tràn ngang (`390/390`, `360/360`), `0` control `< 44px` (Button, Select, Input, Input trong InputGroup, TabsTrigger, Toggle, Pagination, Checkbox/Radio/Switch hit label, Dropdown item `minItemH = 44px`), `0` ô nhập `< 16px`.
   - **Tương tác sống & Chống cắt mép `360×740`:** Dropdown Menu tại `360×740` nằm gọn trong viewport (`left: 41px`, `right: 233px`); AlertDialog (`demo-alert-dialog`) giữ nguyên `open = true` khi click backdrop; Dialog, Sheet (`demo-sheet`), Drawer (`demo-drawer`), Sonner toast mở/đóng sạch; Combobox lọc không dấu `"ha noi"` trả đúng `['Hà Nội']`.
   - **Soi ảnh trực tiếp (`read_file`):** Đã soi 6 ảnh mới (`desktop-1440-top.png`, `desktop-1440-overlays.png`, `desktop-1440-dialog.png`, `mobile-390-top.png`, `mobile-360-dropdown.png`, `storybook-1440.png`) lưu tại thư mục scratch ngoài repo — chữ tiếng Việt thoáng dấu, icon cân hàng, không vỡ layout.

---

## 3. So sánh `v1 → v2` (Sau khi khóa điểm độc lập)

| Hạng mục / Lỗi ở `v1` | Trạng thái ở `v2` | Bằng chứng xác minh mới |
| :--- | :---: | :--- |
| `.ui-alert--destructive` tương phản `3.91:1` (`< 4.5:1`) | **ĐÃ HẾT** | Đo thực tế Playwright: **`7.97:1` (AAA)** (`rgb(136, 19, 55)` trên `rgb(255, 228, 230)`), đồng thời được khóa trong `verify_components_parity.py`. |
| Thiếu hoàn toàn trạng thái `:active` trong `components.css` (`0` rule) | **ĐÃ HẾT** | Có **`10` rule `:active`** trong `components.css` (cùng `22` `:hover`, `16` `:focus-visible`, `17` `:disabled`). |
| Thẻ `<code>` rơi về font monospace mặc định (`R-011`) | **ĐÃ HẾT** | `0` phần tử text ngoài `Inter`; `92/92` thẻ `<code>`/`<kbd>`/`<pre>` dùng `Inter` + `tabular-nums`, xác nhận qua soi ảnh. |
| Mobile `< 44px` ở `.ui-tabs__trigger` (`38px`) và `.ui-input` trong `.ui-input-group` (`42px`) | **ĐÃ HẾT** | `0` lỗi vùng chạm `< 44px` trên cả `390×844` và `360×740`. |

| Chỉ số | `v1` (Trước sửa) | `v2` (Sau sửa) | Chênh lệch |
| :--- | :---: | :---: | :---: |
| **CP1** (30%) | `4` | `4` | `0` |
| **CP2** (25%) | `2` *(Liệt)* | **`4`** | **`+2`** |
| **CP3** (25%) | `3` | **`4`** | **`+1`** |
| **CP4** (20%) | `4` | `4` | `0` |
| **Tổng điểm** | `3.25 / 4.00` | **`4.00 / 4.00`** | **`+0.75`** |
| **Kết luận** | **CHƯA ĐẠT** (`min = 2`) | **ĐẠT** (`min = 4`) | **Vượt chuẩn đối chiếu** |

---

## 4. Tiêu chí `< 4` & Cách sửa

Không có tiêu chí nào `< 4` (`0` lỗi tồn đọng).
