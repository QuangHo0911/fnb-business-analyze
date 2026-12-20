# Every Half mPlaza (`Unit 10C`) — Bottom-Up Visual Essay Case Study

> Case study độc lập cho chi nhánh **Every Half Coffee Roasters - mPlaza (`STORE #31`, `Phòng 10C, Tầng Trệt, mPlaza Saigon, 39 Lê Duẩn, Q.1, TP.HCM`)** theo sườn **3 bước tính ngược chi phí** và **chỉ trình bày kịch bản Cơ sở (Base Case)**.

## Xem trực tiếp tại máy
```sh
python3 -m http.server 8000
```
Mở `http://localhost:8000/case-study/every-half-mplaza/`

## Cấu trúc thư mục
- `00-business-profile.md` (Stage 1) — Hồ sơ pháp nhân, chi nhánh `Unit 10C`, mật độ văn phòng và Corrections Log (`MG-01`).
- `01-demand-receipt-forensics.md` (Stage 2) — Hệ thống `iPOS.vn + M-INVOICE`, menu đồng giá 4 chi nhánh và 3 mốc sản lượng.
- `01-monthly-financial-statements.md`, `02-bottom-up-workings-and-assumptions.md`, `03-source-register-and-evidence-audit.md` (Stage 3) — Bộ BCTC Cơ sở & đầy đủ 5 bảng chi tiết.
- `data/*.csv`:
  - `every-half-mplaza-pnl.csv`, `every-half-mplaza-channel-economics.csv`, `every-half-mplaza-balance-sheet-cashflow.csv` (3 CSV chuẩn đối chiếu kế toán `HG-03`).
  - `mplaza-capex.csv` (`43` dòng), `mplaza-rent-cam.csv`, `mplaza-labor.csv` (`7` vị trí), `mplaza-opex.csv` (`8` điện + `19` định phí + `3` biến phí), `mplaza-cogs-menu.csv` (`30` món).
- `brand-visual-dna.md`, `assets/*.jpg` (Stage 4) — 3 tranh màu nước `1280×720` chuẩn *Japanese Ink & Warm Watercolor*.
- `04-essay-script.md` (Stage 5) — Kịch bản 4 Hồi · 10 Steps.
- `index.html`, `styles.css`, `app.js` (Stage 6) — Trang Visual Essay tĩnh tương tác, zero build step, sẵn sàng deploy GitHub Pages.
- `contracts/stage{1..6}-*.json` và `every-half-mplaza.pipeline-run.json`.

## Kết quả chính (Kịch bản Cơ sở `70 m²`, chưa VAT)
- **Tổng CapEx:** `1.431,0 tr` *(+ cọc `3` tháng `330,7 tr`)* · **Khấu hao:** `29,8 tr/tháng` (`48` tháng)
- **Định phí:** `Thuê + CAM 110,24 tr` + `Lương 66,92 tr` + `OpEx cố định 19,25 tr` + `D&A 29,80 tr` = **`226,17 tr/tháng`**
- **Biên đóng góp:** **`65,78%`** *(COGS `28,66%` + Biến phí OpEx `5,56%`)*
- **Hòa vốn `EBIT = 0`:** **`343,8 tr Net/tháng`** (`~119 bill/ngày` mở `30` ngày, `Net AOV 96.000đ`)
- **Mục tiêu `15%` Store EBIT (chuẩn DSG):** **`445,4 tr Net/tháng`** (`~155 bill/ngày`, Payback `14,7 tháng`)
