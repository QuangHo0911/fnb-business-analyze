# Rubric Parity v1.1 — Toàn bộ 61 Component kiểu `shadcn/ui` (`new-york-v4`) & Icon Lucide

> **Trạng thái:** Nâng cấp `v1.0 → v1.1` ngày `2026-12-21` *(mở rộng từ 9 lên đủ **61/61** component chính thức + tích hợp chuẩn icon **Lucide** theo `R-012` & `R-013`)* · **Chủ sở hữu:** `repo-owner`  
> **Nguồn chuẩn gốc đối chiếu (`new-york-v4`):** `https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/registry/new-york-v4/ui/<name>.tsx` *(đã tải và kiểm trực tiếp toàn bộ **61 file `.tsx`** từ GitHub API ngày `2026-12-21`)*.  
> **Mục đích:** Tạo cơ sở đo kiểm khách quan để **AI Checker (session mới, sạch context)** xác minh từng đợt component HTML/CSS thuần (`case-study/_design-system/components.css` + `components.html` + `ontology/icons.json`) khớp `shadcn/ui` thật tới đâu — không nói suông, không bỏ sót component nào (kể cả `dropdown-menu`).

---

## 1. 8 Ngoại lệ cố ý có Ruling (Áp dụng cho toàn bộ 61 component)

> Quy ước gốc Tailwind v4 khi `--radius: 8px`: `rounded-xs` = `2px`, `rounded-sm` = `4px` (`--radius - 4px`), `rounded-md` = `6px` (`--radius - 2px`), `rounded-lg` = `8px` (`--radius`), `rounded-xl` = `12px` (`--radius + 4px`), `rounded-full` = `999px`.  
> **Mọi sai khác duy nhất ĐƯỢC PHÉP** so với `shadcn/ui` gốc:
> 1. **Màu & Font (`R-006`, `R-008`, `R-011`):** Navy `#000080` + dải `uicolors.app`, bảng màu dữ liệu Tailwind, **duy nhất font `Inter`** (`√φ` 4px, heading `-0.04em`, body/caption/số liệu `0em`, `tabular-nums`; đã xóa `JetBrains Mono` theo `R-011`, thay thế `R-009`).
> 2. **Cỡ chữ tối thiểu & chống iOS tự zoom (`R-011`, `R-018` + `touch-typography-and-layout.md`):** sàn `14px` (`--fs-xs`, nghiêm cấm `font-size <= 12px` và cấm thêm `--fs-*` token mới) cho nhãn/badge/kbd; `16px` (`--fs-ui`) cho `<input>`, `<select>`, `<textarea>` và nút tương tác.
> 3. **Dấu chồng tiếng Việt (`vn-design-system-ux`):** `CardTitle` / `AlertTitle` / `DialogTitle` / `Label` / `Button` dùng `line-height >= 1.25–1.50` thay cho `leading-none` (`1.0`).
> 4. **Vùng chạm mobile (`touch-typography-and-layout.md`):** dưới `40em` (`640px`), mọi control tương tác chính (`button`, `select`, `input`, `tabs`, `dropdown-menu item`, `pagination link`, `checkbox`/`radio` hit wrapper) đạt `min-height: 44px` thay cho `h-8`/`h-9` (`32px`/`36px`).
> 5. **Cấm thanh màu nhấn 1 cạnh (`R-010` / `DS-R13`):** chỉ dùng `Tabs` kiểu rãnh nền `muted` (`variant="default"`), **bỏ** `variant="line"`; `Alert`, `Card`, `Item`, `Sheet`, `Sidebar` chỉ dùng viền đều mảnh `1px` hoặc đường chia mảnh `1px` cấu trúc (không dùng dải màu nhấn dày `>= 2px` hay `::before`/`::after` một cạnh).
> 6. **Không có React / Radix / npm (`AGENTS.md` zero build step):** dùng HTML native (`<button>`, `<select>`, `<input>`, `<textarea>`, `<details>`, `<dialog>`, `popover="auto"`) + JS thuần mỏng khi cần (`Tầng 3`), không giả vờ hỗ trợ focus-trap/typeahead phức tạp của Radix nếu chưa viết thật.
> 7. **Chuẩn Icon Lucide duy nhất (`R-012`, `ontology/icons.json`):** copy SVG path từ `https://lucide.dev/icons` (inline SVG, `0` npm/CDN JS), cố định `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `linecap="round"`, `linejoin="round"`, thang `12/14/16/20/24px` (mặc định `16px`). Icon trang trí gắn `aria-hidden="true"`; nút chỉ có icon gắn `aria-label` tiếng Việt.
> 8. **Phân 4 tầng trung thực cho zero-build (`R-013`):** `T1` (`9` đã build) + `T2` (`29` thuần HTML+CSS) + `T3` (`16` HTML+CSS + native Web API/JS mỏng, gồm `dropdown-menu`) + `T4` (`7` phụ thuộc thư viện React: chỉ chuẩn hóa lớp vỏ CSS hoặc thay bằng native HTML).

---

## 2. Danh mục đầy đủ 61/61 Component `shadcn/ui` (`new-york-v4`)

### 2.1 Tầng 1 — Đã xây & đang có script kiểm tự động (`9 / 61` — **DONE**)

| # | Component (`data-slot`) | Class & thông số gốc `new-york-v4` | Quy đổi CSS `getComputedStyle` (Desktop `1440px`) | Icon Lucide | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | **`alert`** (`alert.tsx`) | `grid grid-cols-[16px_1fr] items-start gap-x-3 gap-y-0.5 rounded-lg border px-4 py-3` · `AlertTitle`: `font-medium` | `radius: 8px`, `border: 1px` (4 cạnh đều), `padding: 12px 16px`, `col-gap: 12px`, `title fw: 500`. Variants: `default`, `info`, `warning`, `destructive`. | `info`, `triangle-alert`, `octagon-x`, `circle-check` | **DONE** |
| 2 | **`badge`** (`badge.tsx`) | `inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap` | `radius: 999px`, `padding: 2px 8px`, `fs: 14px` (`--fs-xs`), `fw: 500`, `gap: 4px`, `border: 1px`. Variants: `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`, `tabular`, `data`. | *(tùy chọn 12px)* | **DONE** |
| 3 | **`button`** (`button.tsx`) | `inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap` · `default: h-9 px-4 py-2`, `sm: h-8 px-3`, `lg: h-10 px-6`, `icon: size-9`, `disabled: opacity-50` | `h: 36px` (`sm: 32`, `lg: 40`, `mobile: >=44`), `px: 16px`, `radius: 6px`, `gap: 8px`, `fw: 500`, `disabled op: 0.5`. | *(tùy chọn 16px)* | **DONE** |
| 4 | **`card`** (`card.tsx`) | `flex flex-col gap-6 rounded-xl border bg-card py-6 shadow-sm` · `Header/Content/Footer: px-6` · `Title: font-semibold` | `radius: 12px`, `border: 1px`, `py: 24px`, `gap: 24px`, `inner px: 24px`, `title fw: 600`, `lh >= 1.25`. Variants: `default`, `paper`. | — | **DONE** |
| 5 | **`select`** (`select.tsx`) | `h-9 rounded-md border border-input px-3 py-2 gap-2 shadow-xs` · content `rounded-md border p-1 shadow-md` | Native `<select>`: `h: 36px` (`mobile: >=44`), `radius: 6px`, `border: 1px`, `px: 12px`, `fs: 16px` *(chống zoom iOS)*. | `chevron-down`, `chevron-up`, `check` | **DONE** |
| 6 | **`separator`** (`separator.tsx`) | Horizontal `h-px w-full bg-border` · Vertical `w-px h-full bg-border` | `height` (ngang) hoặc `width` (dọc) = `1px`, màu `--border`. | — | **DONE** |
| 7 | **`slider`** (`slider.tsx`) | Track `rounded-full bg-muted h-1.5` · Range `bg-primary` · Thumb `size-4 rounded-full border border-primary bg-white shadow-sm` | Track `h: 6px`, `radius: 999px`; thumb `16×16px`, `border: 1px`, nền `#ffffff`, vùng chạm mobile `>=44px`. | — | **DONE** |
| 8 | **`table`** (`table.tsx`) | Wrapper `overflow-x-auto` · `th: h-10 px-2 font-medium whitespace-nowrap` · `tr: border-b last:border-0` · `td: p-2` | `th h >= 40px`, `th px: 8px`, `td p: 8px`, `tr border-bottom: 1px` (`last: 0`), cột số căn phải `Inter tabular-nums`. | — | **DONE** |
| 9 | **`tabs`** (`tabs.tsx`, `default`) | `TabsList: inline-flex w-fit rounded-lg bg-muted p-[3px] h-9` · `TabsTrigger: rounded-md px-2 py-1 text-sm font-medium` · active `bg-background shadow-sm` | List `h: 36px` (`mobile: >=44`), `radius: 8px`, `p: 3px`; trigger `radius: 6px`, `fw: 500`. *(Cấm `variant="line"` theo `R-010`.)* | — | **DONE** |

### 2.2 Tầng 2 — Thuần HTML + CSS, `0` JS bắt buộc (`29 / 61` — **DONE**)

> Dùng HTML semantic native (`<details>`, `<input>`, `<textarea>`, `<fieldset>`, `overflow`, CSS animation).

| # | Component (`new-york-v4`) | Thông số gốc cốt lõi (trích từ `.tsx`) | Cách dựng zero-build & quy đổi CSS | Icon Lucide | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 10 | **`accordion`** | Item `border-b last:border-b-0`; trigger `flex justify-between gap-4 py-4 font-medium`; content `pb-4 text-sm` | `<details>` / `<summary>` + rotate chevron `180deg` khi `[open]` | `chevron-down` (`16px`) | **DONE** |
| 11 | **`aspect-ratio`** | Wrapper khóa tỉ lệ khung hình (`ratio`) | CSS `aspect-ratio: var(--ratio)` + `overflow: hidden` | — | **DONE** |
| 12 | **`attachment`** | `gap-2` (`px-2.5 py-2` content / `p-2` media), compact `gap-2.5 text-xs` | Flex card viền `1px` `--border`, `--radius-lg`, thumbnail media | *(tùy chọn)* | **DONE** |
| 13 | **`avatar`** | `size-8` (`32px`), `sm: size-6` (`24px`), `lg: size-10` (`40px`), `rounded-full bg-muted`; fallback chữ giữa | `<figure>` / `<div>` tròn + `object-cover` + avatar group overlap `-ml-2` | — | **DONE** |
| 14 | **`breadcrumb`** | `flex flex-wrap items-center gap-1.5 sm:gap-2.5`; link `hover:text-foreground`; separator icon `size-3.5` | `<nav aria-label="Breadcrumb"><ol>` | `chevron-right` (`14px`), `ellipsis` (`16px`) | **DONE** |
| 15 | **`bubble`** | `flex flex-col gap-2`; reactions pill `rounded-full bg-muted px-1.5 py-0.5 text-xs` | Bong bóng hội thoại/chú thích `--radius-lg`, căn trái/phải | — | **DONE** |
| 16 | **`button-group`** | `inline-flex items-stretch` nối liền nút (bỏ radius giữa), `ButtonGroupText: rounded-md border bg-muted px-4` | Flex group ghép `.ui-btn` + `.ui-separator--vertical` `1px` | — | **DONE** |
| 17 | **`checkbox`** | `size-4` (`16px`), `rounded-[4px] border border-input shadow-xs`, checked `bg-primary text-primary-foreground`, icon `size-3.5` | Native `<input type="checkbox">` `appearance: none` + nhãn `<label>` hit target `>=44px` mobile | `check` (`14px`) | **DONE** |
| 18 | **`collapsible`** | Khối đóng/mở đơn giản không cần viền phân cách accordion | Native `<details>` / `<summary>` | — | **DONE** |
| 19 | **`empty`** | `flex flex-col items-center gap-6 rounded-lg border border-dashed p-6 md:p-12 text-center`; media icon box `size-10 rounded-lg bg-muted` | Container viền đứt `1px`, `--radius-lg`, icon `24px` trong hộp `40px` | *(slot `24px`)* | **DONE** |
| 20 | **`field`** | `flex flex-col gap-6` (group), field `gap-3`, invalid `text-destructive`, description/error text | `<fieldset>` / `<div class="ui-field">` kết hợp `label` + control + helper/error | — | **DONE** |
| 21 | **`input`** | `h-9 w-full rounded-md border border-input px-3 py-1 shadow-xs focus-visible:ring-[3px]`, `aria-invalid: border-destructive` | Native `<input>`: `h: 36px` (`mobile: >=44`), `radius: 6px`, `fs: 16px` *(chống zoom iOS)* | — | **DONE** |
| 22 | **`input-group`** | Wrapper `h-9 flex items-center rounded-md border border-input`; addon icon/button `size-8` | Flex wrapper bao `<input>` + `.ui-input-group__addon` (`focus-within` ring) | *(tùy chọn `16px`)* | **DONE** |
| 23 | **`item`** | `flex flex-wrap items-center rounded-md border border-transparent`; `default: gap-4 p-4`, `sm: gap-2.5 px-4 py-3` | Hàng danh sách chuẩn có media / content / actions | *(tùy chọn)* | **DONE** |
| 24 | **`kbd`** | `h-5 min-w-5 rounded-sm bg-muted px-1 text-xs font-medium text-muted-foreground` (`20px` height) | `<kbd>` font `Inter` (`tabular-nums`, `14px`, `0em`), `border: 1px` nhẹ tùy chọn | — | **DONE** |
| 25 | **`label`** | `flex items-center gap-2 font-medium`, disabled `opacity-50` | Native `<label for="...">`, `lh >= 1.4` | — | **DONE** |
| 26 | **`marker`** | Đường kẻ nhãn giữa `before/after: h-px flex-1 bg-border`, `border-b pb-2` variant | Flex label + `1px` `--border` rule hai bên | — | **DONE** |
| 27 | **`message`** | `flex w-full gap-2`; `align=end` đảo chiều `flex-row-reverse`; avatar `min-w-8 rounded-full` | Hàng message dùng kèm `avatar` + `bubble` | — | **DONE** |
| 28 | **`native-select`** | Wrapper `relative w-fit`; `<select>` `h-9 rounded-md border border-input pl-3 pr-9 py-2 shadow-xs appearance-none` | Native `<select>` có icon chevron Lucide tuyệt đối bên phải (`pointer-events: none`), `fs: 16px` | `chevron-down` (`16px`) | **DONE** |
| 29 | **`pagination`** | `flex items-center gap-1`; link `size-9` (`36px`, `mobile: >=44`), prev/next `px-2.5 gap-1` | `<nav aria-label="Pagination"><ul>` tái sử dụng style `.ui-btn` `ghost`/`outline` | `chevron-left`, `chevron-right`, `ellipsis` | **DONE** |
| 30 | **`progress`** | Track `h-2 w-full rounded-full bg-primary/20` (`8px`); indicator `bg-primary` | `<div role="progressbar">` hoặc native `<progress>` với `--progress-pct` | — | **DONE** |
| 31 | **`radio-group`** | Group `grid gap-3`; item `size-4 rounded-full border border-input shadow-xs`; dot `size-2 fill-primary` | Native `<input type="radio">` `appearance: none` + dot `8px` giữa, hit target `>=44px` mobile | `circle` (`8px` filled — ngoại lệ duy nhất) | **DONE** |
| 32 | **`scroll-area`** | Track `w-2.5` (`10px`) dọc / `h-2.5` ngang, thumb `rounded-full bg-border` | CSS `overflow: auto` + `scrollbar-width: thin` + `::-webkit-scrollbar` | — | **DONE** |
| 33 | **`skeleton`** | `animate-pulse rounded-md bg-accent` (chú ý: dùng `--muted` dịu mắt trên nền `#f9f9f9`) | Block pulsing opacity + tôn trọng `prefers-reduced-motion` | — | **DONE** |
| 34 | **`spinner`** | `size-4 animate-spin` (`16px`) | Inline Lucide `loader-circle` + CSS `@keyframes spin` + `aria-label="Đang tải"` | `loader-circle` (`16px`) | **DONE** |
| 35 | **`switch`** | `default: w-8 h-[1.15rem]` (`32×18px`, thumb `size-4` `16px`); `sm: w-6 h-3.5` (`24×14px`, thumb `size-3` `12px`); `rounded-full` | Native `<input type="checkbox" role="switch">` + thumb trượt `translateX`, hit wrapper `>=44px` mobile | — | **DONE** |
| 36 | **`textarea`** | `min-h-16 w-full rounded-md border border-input px-3 py-2 shadow-xs focus-visible:ring-[3px]` (`64px` min-height) | Native `<textarea>`, `fs: 16px` *(chống zoom iOS)* | — | **DONE** |
| 37 | **`toggle`** | `h-9 min-w-9 px-2 rounded-md text-sm font-medium` (`sm: h-8`, `lg: h-10`); `outline: border border-input shadow-xs` | `<button aria-pressed="true/false">` (hoặc `<label>` + hidden checkbox thuần CSS) | *(tùy chọn `16px`)* | **DONE** |
| 38 | **`toggle-group`** | `flex w-fit items-center rounded-md` nối liền `.ui-toggle`, `data-[spacing=0]` ghép biên `1px` | Container flex chứa nhóm `.ui-toggle` (radio/checkbox thuần CSS) | — | **DONE** |

### 2.3 Tầng 3 — HTML + CSS + Native Web API / JS thuần mỏng zero-build (`16 / 61` — **DONE**)

> Dùng native `<details>`, HTML Popover API (`popover="auto"`), `<dialog>`, cộng JS thuần tối thiểu (mở/đóng, phím `Esc`, click ngoài, lọc mảng) trong 1 file `components.js` không cần build. **Ghi rõ giới hạn:** không tuyên bố đủ roving-tabindex / collision-positioning phức tạp của Floating UI / Radix.

| # | Component (`new-york-v4`) | Thông số gốc cốt lõi (trích từ `.tsx`) | Cơ chế zero-build đề xuất | Icon Lucide | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 39 | **`dropdown-menu`** | Content `min-w-[8rem] rounded-md border bg-popover p-1 shadow-md`; item `rounded-sm px-2 py-1.5 gap-2 text-sm` (`inset: pl-8`); checkbox/radio item `pl-8` + icon slot `left-2 size-3.5`; separator `h-px bg-border` | `<details>` hoặc `popover="auto"` + JS mỏng Esc/outside-click; mobile item `min-h: 44px` | `check`, `chevron-right`, `circle` | **DONE** |
| 40 | **`popover`** | Content `w-72 rounded-md border bg-popover p-4 shadow-md` (`288px` width) | HTML `popover="auto"` + anchor CSS fallback | — | **DONE** |
| 41 | **`tooltip`** | `w-fit rounded-md bg-foreground px-3 py-1.5 text-xs text-background` + mũi tên xoay `45deg size-2.5 rounded-[2px]` | CSS `:hover/:focus-visible` (hoặc `popover="hint"`) | — | **DONE** |
| 42 | **`hover-card`** | `w-64 rounded-md border bg-popover p-4 shadow-md` (`256px` width) | CSS `:hover/:focus-within` trên wrapper + delay nhẹ | — | **DONE** |
| 43 | **`dialog`** | Overlay `bg-black/50`; content `max-w-[calc(100%-2rem)] sm:max-w-lg rounded-lg border bg-background p-6 gap-4 shadow-lg` | Native `<dialog>` + `.showModal()` + nút đóng `aria-label="Đóng"` | `x` (`16px`) | **DONE** |
| 44 | **`alert-dialog`** | Giống `dialog`: `p-6 gap-4 rounded-lg border shadow-lg`; footer `flex-col-reverse sm:flex-row sm:justify-end gap-2` | Native `<dialog>` chặn click backdrop đóng nhầm, nút xác nhận/hủy | — | **DONE** |
| 45 | **`sheet`** | Panel `fixed inset-y-0 w-3/4 sm:max-w-sm p-4 gap-4 bg-background shadow-lg` trượt trái/phải/trên/dưới (`border: 1px` mảnh) | Native `<dialog>` neo cạnh + CSS transform slide | `x` (`16px`) | **DONE** |
| 46 | **`drawer`** | Panel neo đáy mobile `rounded-t-xl border shadow-lg p-4 gap-4`; thanh kéo trên `w-24 h-2 rounded-full bg-muted` | Native `<dialog>` neo đáy *(không có gesture kéo vuốt vật lý của `vaul`)* | — | **DONE** |
| 47 | **`context-menu`** | Giống `dropdown-menu`: `min-w-[8rem] rounded-md border p-1 shadow-lg`; item `px-2 py-1.5 gap-2` | JS bắt sự kiện `contextmenu` + đặt `top/left` trong viewport | `check`, `chevron-right`, `circle` | **DONE** |
| 48 | **`menubar`** | Thanh `h-9 flex items-center gap-1 rounded-md border bg-background p-1 shadow-xs`; trigger `px-2 py-1 rounded-sm font-medium` | Flex bar chứa các trigger mở panel `dropdown-menu` | `check`, `chevron-right`, `circle` | **DONE** |
| 49 | **`navigation-menu`** | List `flex items-center gap-1`; trigger + chevron `size-3` xoay khi mở; panel `rounded-md border shadow-md` | `<details>` / JS đóng-mở menu ngang (tương thích `header.masthead`) | `chevron-down` (`12px`) | **DONE** |
| 50 | **`sidebar`** | Desktop `16rem` (`256px`), mobile `18rem` (`288px`), icon mode `3rem` (`48px`); item `h-8 rounded-md px-2 gap-2` | Grid/sticky sidebar (như `storybook.html`) + JS toggle mobile `<dialog>` sheet | `panel-left` (`16px`) | **DONE** |
| 51 | **`input-otp`** | Group `flex items-center`; slot `h-9 w-9 border-y border-r border-input first:rounded-l-md last:rounded-r-md` | Các `<input maxlength="1" inputmode="numeric">` + JS tự nhảy ô & backspace | `minus` (`16px`) | **DONE** |
| 52 | **`combobox`** | Ô tìm + list `max-h-96 rounded-md border shadow-md p-1`; item `px-2 py-1.5 gap-2` | `<input>` + `<ul role="listbox">` + JS lọc text không dấu tiếng Việt | `check`, `chevron-down`, `x`, `search` | **DONE** |
| 53 | **`command`** | Palette `rounded-md border shadow-md`; ô tìm `h-12 px-3 gap-2 border-b`; item `px-2 py-1.5 gap-2` | `<dialog>` + `<input>` + JS lọc danh sách (tìm kiếm nhanh / phím `Cmd+K`) | `search` (`16px`) | **DONE** |
| 54 | **`sonner`** *(toast)* | Card `rounded-lg border bg-popover p-4 shadow-md gap-3` | Stack `<div aria-live="polite">` góc dưới + JS `showToast()` tự ẩn | `circle-check`, `info`, `triangle-alert`, `octagon-x`, `loader-circle` | **DONE** |

### 2.4 Tầng 4 — Phụ thuộc thư viện React chuyên dụng (`7 / 61` — chỉ chuẩn hóa vỏ CSS / native HTML)

> Không kéo `recharts`, `embla`, `react-day-picker`, `react-hook-form`, `react-resizable-panels` vào repo zero-build. Giữ trung thực ranh giới:

| # | Component (`new-york-v4`) | Thư viện gốc phụ thuộc | Cách xử lý trung thực trong repo zero-build | Icon Lucide | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 55 | **`calendar`** | `react-day-picker` | Chuẩn hóa vỏ CSS lưới 7 cột + `--cell-size` (`36px`/`44px` mobile); logic ngày nếu cần dùng JS riêng | `chevron-left`, `chevron-right`, `chevron-down` | `SHELL` |
| 56 | **`carousel`** | `embla-carousel-react` | CSS `display: flex; overflow-x: auto; scroll-snap-type: x mandatory` + nút tròn `size-8` (`mobile: 44px`) | `chevron-left`, `chevron-right` | `SHELL` |
| 57 | **`chart`** | `recharts` | Chuẩn hóa CSS container/legend/tooltip (`rounded-lg border px-2.5 py-1.5 text-xs shadow-xl`, dot `10×10px`); biểu đồ thật vẽ bằng `app.js` theo `R-008` | — | `SHELL` |
| 58 | **`direction`** | Radix React Context (`DirectionProvider`) | Dùng thẳng thuộc tính HTML native `dir="ltr"` / `dir="rtl"` — không cần CSS/JS component | — | `NATIVE` |
| 59 | **`form`** | `react-hook-form` | Thay bằng component `field` (`T2`) + HTML5 native validation (`required`, `min`, `max`, `:user-invalid`) | — | `NATIVE` |
| 60 | **`message-scroller`** | `@shadcn/react/message-scroller` | CSS `overflow-y: auto; overscroll-behavior: contain` + nút `chevron-down` cuộn đáy bằng JS mỏng | `chevron-down` (`16px`) | `SHELL` |
| 61 | **`resizable`** | `react-resizable-panels` | CSS `resize: horizontal` đơn giản hoặc thanh kéo `w-3 h-4 rounded-xs border` + pointer drag nếu có nhu cầu | `grip-vertical` (`10px`) | `SHELL` |

> **Kiểm đếm:** `9 (T1) + 29 (T2) + 16 (T3) + 7 (T4) = 61 / 61` component chính thức `shadcn/ui new-york-v4` (`0` thiếu, `0` trùng).

---

## 3. Ma trận Rubric Parity (`CP1..CP4`, 4 bậc `1 → 4`)

> **Phạm vi chấm (khai báo rõ đầu báo cáo):** ghi rõ đang chấm đợt nào — **`Đợt T1` (`9/9`)**, **`Đợt T1+T2` (`38/38`)**, hay **`Toàn bộ T1+T2+T3` (`54/54` + `7` vỏ `T4`)**. Với `T2`/`T3` chưa build, **không** giả vờ chấm `PASS` cho phạm vi `61/61`.

| Tiêu chí · Trọng số · Câu hỏi cốt lõi | Mức 4 — Chuẩn đối chiếu *(4 điểm)* | Mức 3 — Đạt chuẩn parity *(3 điểm · Mốc Đạt)* | Mức 2 — Lệch cục bộ *(2 điểm)* | Mức 1 — Tự chế / Thiếu kiểm *(1 điểm)* |
| :--- | :--- | :--- | :--- | :--- |
| **CP1. Khớp thông số hình học gốc `new-york-v4`** *(30%)*<br>*Số đo `getComputedStyle` trên Desktop `1440px` của toàn bộ component trong đợt chấm có khớp Mục 2 (`±1px`) hay không?* | `100%` component trong đợt chấm khớp Mục 2 (`±1px` cho `height`, `padding`, `border-radius`, `border-width`, `gap`, `font-weight`, `box-shadow`), kèm bảng đo Playwright tự động xuất `0` dòng FAIL ngoài 8 ngoại lệ Mục 1. | `100%` component trong đợt chấm đủ sub-part và thông số hình học chính khớp Mục 2 (`±1px`, sai số nhỏ chiều cao chữ tiếng Việt); không lệch bậc bo góc hay thiếu `shadow-xs`/`shadow-sm`/`shadow-md`. | `70–99%` component trong đợt khớp spec nhưng còn `1–3` component lệch rõ (`> 2px` padding/radius/height, ví dụ `dropdown-menu` thiếu `p-1` / `shadow-md`, `Tabs` rời xanh đặc, `Badge` vuông `4px`). | Dưới `70%` khớp spec gốc, thiếu sub-part chuẩn, hoặc giữ CSS tự chế không đối chiếu `new-york-v4`. |
| **CP2. Token ngữ nghĩa, Trạng thái, Icon Lucide & Luật `R-010`/`R-011`** *(25%)*<br>*Màu, chữ, trạng thái tương tác và icon có đi đúng từ `tokens.css` / `icons.json` và tuân `R-010`..`R-012` hay không?* | `0` hex rời trong `components.css`, `0` thanh màu nhấn 1 cạnh (`R-010` / `DS-R13`), duy nhất `Inter` + `tabular-nums` (`R-011`, `0` `JetBrains Mono` / `ui-badge--mono`), mọi icon dùng **Lucide inline SVG** đúng `viewBox/stroke-width/currentColor` (`R-012`), đủ `default/hover/focus-visible/active/disabled`, tương phản đạt AAA (`>= 7:1`) hoặc AA (`>= 4.5:1`). | `0` hex rời, `0` thanh màu 1 cạnh (`R-010`), `Inter`-only (`R-011`), icon Lucide đồng nhất `currentColor` (`0` emoji thô), đủ trạng thái `default/hover/focus-visible/active/disabled`, màu nhấn đúng `#000080`. | Còn `1–2` mã màu/icon lệch chuẩn (thiếu `focus-visible`/`disabled`, hoặc trộn 1 icon không phải Lucide, hoặc icon thiếu `aria-hidden`), hoặc dùng `navy-600/700` chói làm nút chính thay `#000080`. | Hardcode hex trong `components.css`, vi phạm `R-010` (thanh màu 1 cạnh `>= 2px`), còn `JetBrains Mono` / emoji thô, hoặc tương phản `< 4.5:1`. |
| **CP3. Kết quả hiển thị thật trên Desktop & Mobile tiếng Việt** *(25%)*<br>*Ảnh chụp Playwright `1440×900`, `390×844` (và kiểm `360×740`) có sạch lỗi thị giác, dấu tiếng Việt và vùng chạm hay không?* | `0` lỗi JS/console, `0` tràn ngang ở `390×844` và `360×740`; `components.html` thể hiện đầy đủ mọi variant, state và overlay (`dropdown-menu`/`dialog`/`popover` lúc mở), icon thẳng hàng chữ, không cắt dấu chồng tiếng Việt (`lh >= 1.25–1.50`), mọi control mobile `>= 44×44px` và `<input>`/`<select>`/`<textarea>` `>= 16px`. | `0` lỗi JS/console, `0` tràn ngang `390/360`; không cắt dấu tiếng Việt, icon cân chữ, nhãn ngắn không gãy 2 dòng xấu, control tương tác chính trên mobile `>= 44px` và field nhập `>= 16px`. | Hiển thị cơ bản đúng nhưng còn `1–2` lỗi nhẹ khi soi ảnh (icon lệch `> 2px`, dropdown bị cắt mép viewport `360px`, hoặc `lh` hơi sát dấu). | Có lỗi JS/console, tràn ngang `390/360`, cắt dấu tiếng Việt, input/select `< 16px` gây tự zoom iOS, hoặc overlay che không tắt được. |
| **CP4. Trung thực kiến trúc, Nguồn gốc & Đồng bộ Ontology** *(20%)*<br>*Code có ghi nguồn `new-york-v4`, nêu trung thực phần khác/giới hạn zero-build, đồng bộ `ontology/` (`0` link đứt / `0` mồ côi) và giữ `0` build step hay không?* | Đầu mỗi block `components.css` ghi đường dẫn `new-york-v4/ui/<name>.tsx` + ngoại lệ (kèm `R-006..R-013`); `0` `package.json`/`node_modules`; `ontology/{tokens,typography,icons,slots,components,rules,rulings,essays}.json` `0` link đứt / `0` node mồ côi; nêu trung thực ranh giới Tầng 3–4 (không giả vờ có hành vi Radix/`vaul`/`embla`). | Mỗi component ghi nguồn + điểm khác cố ý; giữ zero-build; `components.json` đăng ký đủ 100% component đã build trong đợt và `icons.json` khớp icon thực dùng; `0` link đứt sang `tokens.json`/`rules.json`/`rulings.json`. | Ghi chú chung thiếu mapping từng component, hoặc còn `1–3` biến/node/icon lệch giữa code thật và `ontology/*.json`. | Không ghi nguồn `shadcn/ui`, cài build step/React/npm trái ruling, tuyên bố sai về `T4`/Radix, hoặc `components.json` tách rời khỏi CSS thật. |

---

## 4. Quy tắc chấm, Ngưỡng Đạt (Cutscore) & Điều kiện liệt

- **Điểm tổng:** `Tổng = 0.30 × CP1 + 0.25 × CP2 + 0.25 × CP3 + 0.20 × CP4` (thang `1.00 → 4.00`).
- **Ngưỡng Đạt:** `min(CP1, CP2, CP3, CP4) >= 3` *(bất kỳ tiêu chí nào `< 3` là **CHƯA ĐẠT**, kể cả khi tổng điểm `>= 3.00`)*.
- **Đầu ra Formative bắt buộc cho Checker:** Với mọi tiêu chí `< 4`, ghi **(a) bằng chứng cụ thể** (component, thuộc tính lệch `expected vs actual px`, `file:dòng` hoặc vùng ảnh chụp) và **(b) cách sửa ngắn nhất**.

---

## 5. 3 Mẫu Neo chấm thử (Anchor Exemplars)

1. **Mẫu Thấp (`1.50 / 4.00` — CHƯA ĐẠT, liệt `CP1, CP2, CP4`):** Dùng CSS tự chế rời rạc, trộn emoji với icon không rõ nguồn, có thanh vàng dày `4px` cạnh trái (`R-010`), chưa kiểm `dropdown-menu`, không cập nhật `components.json`/`icons.json`. **`CP1=1, CP2=1, CP3=3, CP4=1` → `1.50` — KHÔNG ĐẠT**.
2. **Mẫu Đạt chuẩn (`3.00 / 4.00` — ĐẠT cho phạm vi đợt khai báo):** Đủ `100%` component trong đợt (`T1` `9/9`, hoặc `T1+T2+T3` `54/54`), khớp Mục 2 (`±1px`), `0` hex rời, `0` thanh màu 1 cạnh, `Inter`-only, icon Lucide `currentColor` (`0` emoji), mobile `>= 44px` & `0` tràn ngang, ontology `0` link đứt — còn 1–2 sai số nhỏ hoặc thiếu bảng xuất tự động `getComputedStyle` cho vài state phụ. **`CP1=3, CP2=3, CP3=3, CP4=3` → `3.00` — ĐẠT**.
3. **Mẫu Chuẩn đối chiếu (`4.00 / 4.00` — ĐẠT):** Đầy đủ bảng `verify_components_parity.py` (`expected` vs `actual` → `0` FAIL) cho toàn bộ component trong đợt, `0` lỗi ontology (`tokens`, `typography`, `icons`, `slots`, `components`, `rules`, `rulings`, `essays`), đủ ảnh Desktop/Mobile soi cả trạng thái mở của `dropdown-menu`/`dialog`/`popover`, nêu trung thực phần `T4` không kéo React. **`CP1=4, CP2=4, CP3=4, CP4=4` → `4.00` — ĐẠT**.

---

## 6. Prompt Test-Run cho AI Checker (session mới sạch context)

```text
Bạn là Checker độc lập (session mới, không có context từ Maker) trong repo /Users/apple/fnb-business-analyze.
Hãy chấm chéo bộ component HTML/CSS kiểu shadcn/ui (new-york-v4) và chuẩn icon Lucide theo rubric:
  case-study/_design-system/ontology/rubric-components-v1.md

PHẠM VI CHẤM: Ghi rõ ở đầu báo cáo là đang chấm Đợt T1 (9/9 hiện đã build) HAY Đợt mở rộng (T1+T2+T3), và liệt kê rõ các component chưa build thuộc T2/T3/T4 (không chấm PASS khống).

NGUYÊN TẮC BẮT BUỘC:
1. Chỉ đọc & chấm — KHÔNG sửa code, CSS, HTML, ontology hay rubric. Chỉ ghi 1 file báo cáo:
   case-study/_design-system/components-evaluation-v1.md
   (Ảnh chụp Playwright lưu ở thư mục scratch ngoài repo.)
2. KHÔNG đọc lời tự giải trình của Maker. Chỉ kiểm bằng chứng gốc:
   - case-study/_design-system/tokens.css, components.css, components.html
   - case-study/_design-system/ontology/{tokens,typography,icons,slots,components,rules,rulings,essays}.json
   - Kiểm tra không có package.json / node_modules trong case-study/_design-system/.
   - Chạy: python3 case-study/_design-system/scripts/verify_components_parity.py
   - Tự kiểm điểm mù script: độ tương phản mọi variant Button/Badge/Alert, hover/focus-visible/active/disabled, canh icon + chữ, dấu chồng tiếng Việt, provenance new-york-v4, icon Lucide inline SVG (viewBox/stroke-width/currentColor/aria-hidden per R-012), 0 emoji thô, 0 JetBrains Mono / ui-badge--mono (R-011), 0 thanh màu nhấn 1 cạnh (R-010).
   - Chụp ảnh Playwright MỚI của components.html ở 1440×900 và 390×844 (kiểm overflow 390×844 và 360×740), mở trực tiếp từng ảnh bằng read_file.
3. Chấm CP1, CP2, CP3, CP4 (1..4) theo đúng ranh giới từng hàng, tính:
   Tổng = 0.30*CP1 + 0.25*CP2 + 0.25*CP3 + 0.20*CP4; min; Kết luận (ĐẠT khi min >= 3).
4. Với mọi tiêu chí < 4, ghi rõ (a) bằng chứng cụ thể (component, expected vs actual, file:dòng hoặc vùng ảnh) và (b) cách sửa ngắn nhất.
```
