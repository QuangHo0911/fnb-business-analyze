# F&B Business Analyze

Kho nghiên cứu tài chính và mô hình kinh doanh F&B tại Việt Nam theo phương pháp **Bottom-up** (từ hóa đơn công khai và dữ liệu thực địa). Repo kết hợp **Visual Essay tương tác** chuẩn The Pudding (mobile-first), **Knowledge Packs chuẩn ontology** và **pipeline 6 chặng** cho Agent.

---

## 1. Case Study Hiện Có

| Thương hiệu | Quy mô mô hình hóa | Tiêu điểm tài chính *(ước tính)* | Tài liệu & Sản phẩm |
| :--- | :--- | :--- | :--- |
| **[Every Half Coffee Roasters](./case-study/every-half/README.md)** | 47 cửa hàng + 2 xưởng rang + B2B/CPG *(cuối 2026)* | Doanh thu thuần ~22,0 tỷ VNĐ/tháng · Store EBIT ~15,25% · Company EBIT +5,2% | [Tóm tắt](./case-study/every-half/README.md) · [Visual Essay (Live)](https://quangho0911.github.io/fnb-business-analyze/case-study/every-half/) · [BCTC 3 bảng](./case-study/every-half/01-monthly-financial-statements.md) · [CX Service Blueprint](./case-study/every-half/service-blueprint/every-half-cx-blueprint.html) · [CSV Data](./case-study/every-half/data/) |
| **[Highlands Coffee](./case-study/highlands-coffee/README.md)** | 1.117 cửa hàng (983 tự vận hành + 134 nhượng quyền) + Nhà máy Cái Mép + CPG *(Q3/2026)* | Doanh thu thuần ~506,0 tỷ VNĐ/tháng · Company EBITDA 112,6 tỷ (22,3%) · FCF +35,0 tỷ/tháng | [Tóm tắt](./case-study/highlands-coffee/README.md) · [Visual Essay (Live)](https://quangho0911.github.io/fnb-business-analyze/case-study/highlands-coffee/) · [BCTC 3 bảng](./case-study/highlands-coffee/01-monthly-financial-statements.md) · [Source Register](./case-study/highlands-coffee/03-source-register-and-evidence-audit.md) · [CSV Data](./case-study/highlands-coffee/data/) |

---

## 2. Cấu Trúc Kho Lưu Trữ

```text
fnb-business-analyze/
├── case-study/
│   ├── _standards/
│   │   └── illustration-style-guide.md      # Chuẩn minh họa Japanese Ink & Warm Watercolor + Rule 0
│   └── every-half/                          # Case study hoàn chỉnh đầu tiên (Every Half Coffee Roasters)
│       ├── 01-monthly-financial-statements.md
│       ├── 02-bottom-up-workings-and-assumptions.md
│       ├── 03-source-register-and-evidence-audit.md
│       ├── 04-roastery-sourcing-and-cx-revenue-model.md
│       ├── brand-visual-dna.md              # Hồ sơ nhận diện thương hiệu reverse-engineered từ thực tế
│       ├── contracts/                       # JSON contracts đã kiểm định cho từng chặng (Stage 1..6)
│       ├── data/                            # 3 bảng CSV (Consolidated P&L, Unit Economics, BS & Cash Flow)
│       ├── assets/                          # Tranh minh họa 16:9 tối ưu web
│       ├── service-blueprint/               # CX Service Blueprint song ngữ VI | EN (JSON + HTML)
│       ├── index.html · styles.css · app.js # Visual Essay tương tác, sẵn sàng deploy GitHub Pages
│       └── every-half.pipeline-run.json     # Manifest điều phối & trạng thái 6 Human Gates
│
├── knowledge/                               # Các Knowledge Packs kiến trúc ontology-first
│   ├── fnb-business-finance/                # Chuẩn BCTC F&B (USAR, Starbucks US GAAP, TT 99/2025/TT-BTC)
│   └── disclaimers/                         # Khung pháp lý, ngôn ngữ & UX cho tuyên bố miễn trừ trách nhiệm
│
└── .agents/
    └── skills/                              # Bộ 7 workspace skills điều phối pipeline phân tích F&B
        ├── fnb-case-study-orchestrator/     # Điều phối tổng, khởi tạo dự án & kiểm định liên hoàn
        ├── fnb-business-intelligence/       # Stage 1: Pháp nhân, gọi vốn, định vị & biến thể cửa hàng
        ├── fnb-forensic-demand-pricing/     # Stage 2: Giải mã bill POS, HĐĐT (MCCQT) & Google Maps
        ├── fnb-bottom-up-financial-model/   # Stage 3: Mô hình tài chính 3 bảng + Source Register 3 tầng
        ├── fnb-brand-visual-dna-art/        # Stage 4: Brand Visual DNA Gate (Rule 0) & 3 tranh màu nước
        ├── fnb-visual-essay-copy-structure/ # Stage 5: Kịch bản Visual Essay 4 hồi – 10 nhịp chuẩn tiếng Việt
        └── fnb-visual-essay-web-qa/         # Stage 6: Build web mobile-first & QA Playwright đa màn hình
```

---

## 3. Quy Trình Phân Tích & Xuất Bản 6 Chặng

Pipeline được điều phối bởi [`fnb-case-study-orchestrator`](./.agents/skills/fnb-case-study-orchestrator/SKILL.md). Cơ chế kiểm soát gồm **3 tầng Gate**: *6 Human Soft Gates `HUM-01..06`*, *10 Agent Medium Gates `MG-01..10`* và *12 Hard Gate validators tự động `HG-01..12`*.

| Chặng | Skill | Đầu ra cốt lõi | Hard Gate Validator |
| :---: | :--- | :--- | :--- |
| **1** | [`fnb-business-intelligence`](./.agents/skills/fnb-business-intelligence/SKILL.md) | Hồ sơ pháp nhân, lịch sử gọi vốn, danh mục biến thể mặt bằng | `verify_stage1_profile.mjs` |
| **2** | [`fnb-forensic-demand-pricing`](./.agents/skills/fnb-forensic-demand-pricing/SKILL.md) | Kiểm chứng POS/HĐĐT máy tính tiền, giờ mở cửa, sản lượng & Net AOV | `verify_stage2_demand.mjs` |
| **3** | [`fnb-bottom-up-financial-model`](./.agents/skills/fnb-bottom-up-financial-model/SKILL.md) | P&L hợp nhất, Unit Economics theo variant, Bảng cân đối, Cash Flow, 3 CSV & Source Register | `verify_financial_model.py` |
| **4** | [`fnb-brand-visual-dna-art`](./.agents/skills/fnb-brand-visual-dna-art/SKILL.md) | `brand-visual-dna.md` + bộ tranh minh họa theo [Illustration Style Guide](./case-study/_standards/illustration-style-guide.md) | `verify_brand_art.mjs` |
| **5** | [`fnb-visual-essay-copy-structure`](./.agents/skills/fnb-visual-essay-copy-structure/SKILL.md) | Kịch bản 4 hồi – 10 nhịp tối ưu đọc trên mobile | `verify_essay_copy.py` |
| **6** | [`fnb-visual-essay-web-qa`](./.agents/skills/fnb-visual-essay-web-qa/SKILL.md) | Trang web tĩnh `index.html` + QA Playwright (`1440px`, `390px`, `360px`) | `verify_web_qa.py` |

Pipeline hỗ trợ 3 chế độ chạy:
- `full_staged`: chế độ mặc định, dừng duyệt ở từng chặng từ Stage 1 đến Stage 6.
- `analysis_only`: dừng sau Stage 3 khi chỉ cần bộ BCTC và bảng CSV.
- `resume_stage`: cập nhật cục bộ từ bất kỳ chặng nào.

---

## 4. Knowledge Packs (`knowledge/`)

Toàn bộ chuẩn kế toán và nguyên tắc công bố thông tin được tổ chức thành các gói tri thức có nguồn trích dẫn (`sources/`, `claims/`, `entities/`, `ontology.yaml`):

- **`knowledge/fnb-business-finance/`**:
  - [Khung mô hình kinh doanh F&B](./knowledge/fnb-business-finance/fnb-business-model-frameworks.md)
  - [Cấu trúc P&L tháng chuẩn USAR & Starbucks US GAAP](./knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md)
  - [BCTC năm & chuẩn Thông tư 99/2025/TT-BTC](./knowledge/fnb-business-finance/fnb-annual-financial-statements.md)
  - [Hướng dẫn đọc BCTC ngành F&B](./knowledge/fnb-business-finance/how-to-read-fnb-financials.md)
- **`knowledge/disclaimers/`**:
  - [Khái niệm & phân loại Disclaimer](./knowledge/disclaimers/what-is-a-disclaimer.md)
  - [Phân biệt Disclaimer, Waiver và Terms](./knowledge/disclaimers/disclaimer-vs-waiver-vs-terms.md)
  - [Khung pháp lý & thiết kế UX cho tuyên bố miễn trừ](./knowledge/disclaimers/writing-and-ux-disclaimer-frameworks.md)

---

## 5. Hướng Dẫn Chạy Local & Kiểm Định

### Yêu cầu môi trường
- **Node.js** (chạy các script khởi tạo và validator `.mjs`)
- **Python 3** (chạy local HTTP server và các validator `.py`; cần thêm Playwright nếu chạy bộ kiểm định giao diện Stage 6)

### Xem Visual Essay & Service Blueprint trên máy
Chạy máy chủ tĩnh tại thư mục gốc của repo:

```bash
python3 -m http.server 8000
```

Sau đó mở trình duyệt tại:
- Visual Essay Every Half: `http://localhost:8000/case-study/every-half/`
- Visual Essay Highlands Coffee: `http://localhost:8000/case-study/highlands-coffee/`
- CX Service Blueprint: `http://localhost:8000/case-study/every-half/service-blueprint/every-half-cx-blueprint.html`

### Khởi tạo một Case Study mới

```bash
node .agents/skills/fnb-case-study-orchestrator/scripts/init_fnb_case_study.mjs \
  --dir "case-study/<brand-slug>" \
  --slug "<brand-slug>" \
  --brand "<Tên Thương Hiệu>"
```

### Chạy bộ kiểm định liên hoàn (Hard Gates)

```bash
node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
  --run-manifest "case-study/every-half/every-half.pipeline-run.json" \
  --verify-downstream
```

---

## 6. Nguyên Tắc Bằng Chứng & Miễn Trừ Trách Nhiệm

- **Hệ thống nhãn bằng chứng 3 tầng:** Mọi con số trong các bộ phân tích đều được gắn nhãn tường minh:
  - `[T1: Fact]` — Dữ liệu sơ cấp có thể kiểm chứng từ chứng từ, hóa đơn công khai, công bố nhà đầu tư và website chính thức.
  - `[T2: Proxy]` — Mức giá và chuẩn thị trường thực địa dùng thay cho hợp đồng nội bộ không công bố.
  - `[T3: Assumption]` — Giả định mô hình hóa cần kiểm chứng bổ sung qua khảo sát thực địa (Channel Check).
- **Minh bạch hình ảnh:** Tranh minh họa theo chuẩn *Japanese Ink & Warm Watercolor* được tạo bằng AI để trực quan hóa câu chuyện. Phần này tách biệt hoàn toàn với số liệu và chứng từ thực tế.
- **Miễn trừ trách nhiệm:** Toàn bộ tài liệu chỉ phục vụ mục đích nghiên cứu và phân tích mô hình kinh doanh. Nội dung không phải báo cáo tài chính đã kiểm toán và không cấu thành khuyến nghị đầu tư hay tư vấn pháp lý.
