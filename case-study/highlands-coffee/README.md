# Highlands Coffee — Phân tích Mô hình Kinh doanh, BCTC 3 Bảng & Visual Essay

Case study giải phẫu cấu trúc thành công của **Highlands Coffee** (Công ty Cổ phần Dịch vụ Cà phê Cao Nguyên · MST `0309965814` · Holding: CTCP SF Vũng Tàu · MST `3501919128`) tại mốc vận hành **Quý III/2026** (`1.117` cửa hàng: `983` tự vận hành + `134` nhượng quyền, EBITDA 9T/2026 ~992 tỷ VND, định giá giao dịch 800 triệu USD tháng 09/2026 trước thềm IPO Q1/2027).

## Cấu trúc thư mục

* **Web Visual Essay (GitHub Pages ready):** `index.html`, `styles.css`, `app.js`
* **Tài liệu nghiên cứu & BCTC:**
  * `00-business-profile.md` — Hồ sơ pháp nhân, lịch sử vốn, 5 biến thể mặt bằng và Nhật ký đính chính (`MG-01`).
  * `01-demand-receipt-forensics.md` — Hạ tầng Dcorp R-Keeper + Bkav eHoadon, kiến trúc giá phễu 29k, VAT 8% và khung sản lượng (`MG-02`).
  * `01-monthly-financial-statements.md` — P&L Hợp nhất chuẩn Starbucks 10-K, Unit Economics USAR, Bảng Cân đối TT99/2025, Lưu chuyển Tiền tệ & Ma trận Độ nhạy (`MG-03`, `MG-05`).
  * `02-bottom-up-workings-and-assumptions.md` — SKU COGS, Total Loaded Labor (`1,30×`), CapEx/Khấu hao và 4 Đòn bẩy kinh tế ẩn (`MG-04`).
  * `03-source-register-and-evidence-audit.md` — Sổ Đăng ký Nguồn 3 Tầng `[T1/T2/T3]` & Kịch bản Channel-Check 1 ngày.
  * `04-essay-script.md` — Kịch bản Visual Essay 4 Hồi — 10 Steps chuẩn The Pudding (`MG-08`, `MG-09`).
  * `brand-visual-dna.md` — Hồ sơ nhận diện thương hiệu thực tế (`Rule 0`, `MG-06`).
* **Dữ liệu CSV chuẩn hóa:** `data/highlands-coffee-consolidated-pnl.csv`, `data/highlands-coffee-unit-economics-by-variant.csv`, `data/highlands-coffee-balance-sheet-cashflow.csv`
* **Tranh minh họa màu nước (`1280×720`, `16:9`):** `assets/hero-highlands.jpg`, `assets/mid-variants-highlands.jpg`, `assets/outro-roastery-cpg.jpg`
* **Hợp đồng kiểm định tự động:** `highlands-coffee.pipeline-run.json` & `contracts/stage1..stage6*.json`

## Xem cục bộ (Local Preview)

```sh
python3 -m http.server 8080 --directory case-study/highlands-coffee
# Mở trình duyệt tại http://localhost:8080/index.html
```
