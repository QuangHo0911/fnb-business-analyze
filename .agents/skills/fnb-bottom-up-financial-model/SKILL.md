---
name: fnb-bottom-up-financial-model
description: >-
  Stage 3 of the F&B Case Study pipeline. Builds a fully reconciled, bottom-up 3-statement monthly
  financial model for any F&B chain: SKU-level COGS from local wholesale prices, variant-level
  Occupancy/Rent, Total Loaded Labor (including 21.5% employer social insurance + 13th-month salary),
  equipment & fit-out CapEx/D&A, HQ G&A from job postings/LinkedIn, Consolidated Monthly P&L
  (Starbucks US GAAP format), Store-Level Unit Economics (USAR format), Balance Sheet (Circular
  99/2025/TT-BTC), Monthly Cash Flow, Sensitivity Matrix, 3 CSV tables, and a 3-Tier Source Register
  plus Field Channel-Check Playbook. Enforces MG-03..05, HG-03, HG-04, and HUM-03.
---

# Stage 3: Bottom-Up Financial Model (`fnb-bottom-up-financial-model`)

Skill dựng **Báo cáo Tài chính Hằng tháng hợp nhất 3 bảng + Unit Economics từng Variant + 3 file CSV + Source Register 3 tầng** từ dữ liệu thực địa và giá thị trường địa phương.

* Chuẩn kế toán tham chiếu bắt buộc: `/Users/apple/fnb-business-analyze/knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md`
* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/stage3-finance-contract.json](./resources/stage3-finance-contract.json)
* Hard Gate Accounting Validator (`HG-03`, `HG-04`): [scripts/verify_financial_model.py](./scripts/verify_financial_model.py)

---

## 1. Quy Trình Thực Thi

1. **Bóc tách COGS theo SKU (`[T2: Proxy]`):** Tra cứu giá sỉ thực tế từng nguyên liệu cốt lõi (hạt cà phê/trà/thịt, sữa tươi vs sữa hạt, bánh/topping, bao bì), tính **Theoretical COGS** theo Sales Mix, cộng **Waste & Calibration (`3%–4,5%`)** để ra **Actual COGS %** trên Net Sales.
2. **Bóc tách Store OpEx & CapEx theo từng Variant (`[T1 + T2]`):**
   - **Occupancy (Rent + CAM):** Tra giá thuê thực tế tại đúng tòa nhà/phân khu của từng variant.
   - **Total Loaded Labor (`HG-04`):** Tra lương tuyển dụng thực tế của thương hiệu; **BẮT BUỘC** áp hệ số tải `>= 1.25×` (chuẩn VN `~1.30×`: BHXH/BHYT/BHTN DN đóng `21,5%` + trích trước lương tháng 13 `8,33%`) cho toàn bộ nhân sự Full-time.
   - **CapEx & Khấu hao:** Xác minh model thiết bị thật tại quầy/bếp/xưởng + đơn giá thi công/m²; chia đều theo kỳ hạn hợp đồng thuê (36–48 tháng) để ra D&A và Payback Period.
3. **Bóc tách HQ (G&A), B2B/CPG, Balance Sheet & Cash Flow:**
   - Dựng sơ đồ nhân sự Back-office từ tin tuyển dụng thật + giá phần mềm POS/HĐĐT/ERP.
   - Lập **P&L Hợp nhất chuẩn Starbucks (US GAAP Form 10-K)**, **P&L 5 Variants chuẩn USAR**, **Báo cáo Tình hình Tài chính (Thông tư 99/2025/TT-BTC)**, **Lưu chuyển Tiền tệ tháng** và **Ma trận Độ nhạy (Sensitivity Matrix)**.
4. **3 Medium Gates bắt buộc (`MG-03`, `MG-04`, `MG-05`):**
   - `MG-03` **Triangulation:** So sánh Store EBIT, Gross Margin, CapEx với mỏ neo nhà đầu tư/BCTC đối thủ (Starbucks, Golden Gate...); giải trình mọi độ lệch `> 3 điểm %`.
   - `MG-04` **Non-Obvious Levers:** Chỉ ra ít nhất **2 đòn bẩy kinh tế ẩn / ngược trực giác** rút ra từ số liệu thật.
   - `MG-05` **Sensitivity & Breakeven:** Tính chính xác điểm hòa vốn EBIT theo doanh thu/quán và mốc số quán kích hoạt Operating Leverage.
5. **Xuất bộ tài liệu & Chạy Hard Gate (`HG-03`, `HG-04`):**
   - Xuất: `01-monthly-financial-statements.md`, `02-bottom-up-workings-and-assumptions.md`, `03-source-register-and-evidence-audit.md`, 3 file CSV (`data/*-consolidated-pnl.csv`, `data/*-unit-economics-by-variant.csv`, `data/*-balance-sheet-cashflow.csv`), và `contracts/stage3-finance.json`.
   - Chạy validator:
     ```sh
     python3 .agents/skills/fnb-bottom-up-financial-model/scripts/verify_financial_model.py \
       --project-dir "<project-dir>"
     ```
   - Dừng ở **Soft Gate `HUM-03`** để user kiểm duyệt trọn bộ BCTC & Source Register.

---

## 2. Agent Rules & DON'T

### DO
- Gắn nhãn `[T1: Fact]`, `[T2: Proxy]`, `[T3: Assumption]` cho 100% chỉ số trọng yếu.
- Viết kèm **Field Channel-Check Playbook** trong `03-source-register-and-evidence-audit.md` cho mọi biến số `[T3]` còn thiếu.

### DON'T
- Không quên BHXH/lương tháng 13 trong Labor Cost (`HG-04` sẽ FAIL ngay nếu `loadedLaborMultiplier < 1.25`).
- Không để bảng cân đối lệch dù chỉ `0.01 tỷ` hoặc tổng các Variants lệch tổng Retail trên P&L hợp nhất.
