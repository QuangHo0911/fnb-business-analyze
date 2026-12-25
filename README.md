# F&B Business Analyze

Kho nghiên cứu tài chính và mô hình kinh doanh F&B tại Việt Nam theo phương pháp **Bottom-up** (từ hóa đơn công khai và dữ liệu thực địa). Repo kết hợp **Visual Essay tương tác** chuẩn The Pudding (mobile-first, dùng chung Design System v1.0), **5 Knowledge Packs chuẩn ontology** và **pipeline 6 chặng** cho Agent.

---

## 1. Case Study Hiện Có

| Thương hiệu | Quy mô mô hình hóa | Tiêu điểm tài chính *(ước tính, sau luật lao động `01/07/2025`)* | Tài liệu & Sản phẩm |
| :--- | :--- | :--- | :--- |
| **[Every Half Coffee Roasters](./case-study/every-half/README.md)** | 47 cửa hàng + 2 xưởng rang + B2B/CPG *(run-rate quán trưởng thành)* | Doanh thu thuần ~22,0 tỷ/tháng · Store EBIT **14,75%** · Company EBIT **+0,93 tỷ (4,2%)** · Current Ratio **`5,09×`** | [Tóm tắt](./case-study/every-half/README.md) · [Visual Essay (Live)](https://quangho0911.github.io/fnb-business-analyze/case-study/every-half/) · [BCTC 3 bảng](./case-study/every-half/01-monthly-financial-statements.md) · [CX Service Blueprint](./case-study/every-half/service-blueprint/every-half-cx-blueprint.html) · [CSV Data](./case-study/every-half/data/) |
| **[Highlands Coffee](./case-study/highlands-coffee/README.md)** | 1.117 cửa hàng (983 tự vận hành + 134 nhượng quyền) + Nhà máy Cái Mép *(Q3/2026)* | Doanh thu thuần ~506,0 tỷ/tháng · Company EBITDA **109,6 tỷ (21,7%)** · FCF **+32,6 tỷ/tháng** *(pre-CFF)* | [Tóm tắt](./case-study/highlands-coffee/README.md) · [Visual Essay (Live)](https://quangho0911.github.io/fnb-business-analyze/case-study/highlands-coffee/) · [BCTC 3 bảng](./case-study/highlands-coffee/01-monthly-financial-statements.md) · [Source Register](./case-study/highlands-coffee/03-source-register-and-evidence-audit.md) · [CSV Data](./case-study/highlands-coffee/data/) |
| **[Every Half mPlaza](./case-study/every-half-mplaza/README.md)** | 1 cửa hàng đơn lẻ (Unit 10C, ~70 m², Q.1 TP.HCM) | Hòa vốn EBIT=0 tại **347,3 tr/tháng (121 hóa đơn/ngày)** · Biên 15% tại **449,9 tr (156 hóa đơn/ngày)** | [Tóm tắt](./case-study/every-half-mplaza/README.md) · [Visual Essay (Live)](https://quangho0911.github.io/fnb-business-analyze/case-study/every-half-mplaza/) · [BCTC 3 bảng](./case-study/every-half-mplaza/01-monthly-financial-statements.md) · [CSV Data](./case-study/every-half-mplaza/data/) |

---

## 2. Cấu Trúc Kho Lưu Trữ

```text
fnb-business-analyze/
├── .github/workflows/verify-gates.yml       # CI Linux: test phá thử + HG-01..12 + DS-R01..16
├── case-study/
│   ├── _design-system/                      # Thư viện Visual Essay DS v1.0 (tokens, essay, components, ontology)
│   ├── _standards/
│   │   └── illustration-style-guide.md      # Chuẩn minh họa Japanese Ink & Warm Watercolor + Rule 0
│   ├── every-half/                          # Case study chuỗi Every Half (47 quán, có service-blueprint/)
│   ├── highlands-coffee/                    # Case study chuỗi Highlands Coffee (1.117 quán)
│   └── every-half-mplaza/                   # Case study chi nhánh đơn lẻ (reverse-costing 3 bước)
│
├── knowledge/                               # 5 Knowledge Packs ontology-first (trạng thái hiện tại: draft/RUNNING)
│   ├── fnb-business-finance/                # Chuẩn BCTC F&B (USAR, Starbucks FY24 10-K, TT 99/2025/TT-BTC)
│   ├── disclaimers/                         # Khung pháp lý, giới hạn phạm vi US/EU & UX miễn trừ trách nhiệm
│   ├── tldr-fnb-case-study/                 # Khung viết TL;DR cho case study F&B
│   ├── web-ui-ux-mobile-first/              # Chuẩn UX mobile-first, WCAG 2.2, CWV & visual essay
│   └── business-case-study-writing/         # Stack 4 tầng viết case study (Answer-First, ABT, Toulmin)
│
└── .agents/skills/                          # Bộ 7 workspace skills điều phối pipeline phân tích F&B
    ├── fnb-case-study-orchestrator/         # Điều phối tổng, schema/image/hash helpers & test_gates_negative.py
    ├── fnb-business-intelligence/           # Stage 1 (HG-02a): Pháp nhân, gọi vốn, định vị & biến thể
    ├── fnb-forensic-demand-pricing/         # Stage 2 (HG-02b): POS, HĐĐT (TT 78/2021 MCCQT), Maps & Net AOV
    ├── fnb-bottom-up-financial-model/       # Stage 3 (HG-03/04): BCTC 3 bảng + Source Register 3 tầng
    ├── fnb-brand-visual-dna-art/            # Stage 4 (HG-05): Brand Visual DNA Gate (Rule 0) & 3 tranh 16:9
    ├── fnb-visual-essay-copy-structure/     # Stage 5 (HG-06): Kịch bản Visual Essay & dual-file copy lint
    └── fnb-visual-essay-web-qa/             # Stage 6 (HG-07..11): Web mobile-first & QA Playwright
```

---

## 3. Quy Trình Phân Tích & Kiểm Định 6 Chặng

Pipeline được điều phối bởi [`fnb-case-study-orchestrator`](./.agents/skills/fnb-case-study-orchestrator/SKILL.md) với **3 tầng Gate**: *6 Human Soft Gates `HUM-01..06` (Mức chặt: bắt buộc `approvedBy` + SHA-256 `artifactHashes`, cấm `auto_approved` lên `readyToPublish: true`)*, *10 Agent Medium Gates `MG-01..10`* và *12 Hard Gate validators tự động `HG-01..12`*.

| Chặng | Skill | Đầu ra cốt lõi | Hard Gate Validator |
| :---: | :--- | :--- | :--- |
| **1** | [`fnb-business-intelligence`](./.agents/skills/fnb-business-intelligence/SKILL.md) | Hồ sơ pháp nhân, gọi vốn, danh mục biến thể | `verify_stage1_profile.mjs` (`HG-02a`) |
| **2** | [`fnb-forensic-demand-pricing`](./.agents/skills/fnb-forensic-demand-pricing/SKILL.md) | Chứng từ POS/HĐĐT, lưu ý TT 78/2021 MCCQT, Net AOV | `verify_stage2_demand.mjs` (`HG-02b`) |
| **3** | [`fnb-bottom-up-financial-model`](./.agents/skills/fnb-bottom-up-financial-model/SKILL.md) | P&L, Unit Economics, `B01-DN`, Cash Flow, 3 CSV | `verify_financial_model.py` (`HG-03/04`) |
| **4** | [`fnb-brand-visual-dna-art`](./.agents/skills/fnb-brand-visual-dna-art/SKILL.md) | `brand-visual-dna.md` + tranh 16:9 kiểm tra đa nền tảng | `verify_brand_art.mjs` (`HG-05`) |
| **5** | [`fnb-visual-essay-copy-structure`](./.agents/skills/fnb-visual-essay-copy-structure/SKILL.md) | Kịch bản Visual Essay + lint song song `.md` & `index.html` | `verify_essay_copy.py` (`HG-06`) |
| **6** | [`fnb-visual-essay-web-qa`](./.agents/skills/fnb-visual-essay-web-qa/SKILL.md) | Trang web tĩnh + QA Playwright (`1440px`, `390px`, `360px`) | `verify_web_qa.py` (`HG-07..11`) |

---

## 4. Knowledge Packs (`knowledge/`)

Toàn bộ chuẩn kế toán và nguyên tắc công bố được lưu dưới dạng gói tri thức ontology-first (`sources/`, `claims/`, `entities/`, `ontology.yaml`). *(Trạng thái hiện tại: `draft` / `RUNNING` — các claim chưa đủ 2 nguồn độc lập vẫn giữ nhãn `draft`, không nâng khống lên `reviewed`.)*

- **`knowledge/fnb-business-finance/`**: [Mô hình kinh doanh F&B](./knowledge/fnb-business-finance/fnb-business-model-frameworks.md) · [P&L tháng USAR & đối chiếu Starbucks 10-K / TT 99/2025](./knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md) · [BCTC năm & TT 99/2025/TT-BTC](./knowledge/fnb-business-finance/fnb-annual-financial-statements.md) · [Hướng dẫn đọc BCTC F&B](./knowledge/fnb-business-finance/how-to-read-fnb-financials.md)
- **`knowledge/disclaimers/`**: [Khái niệm & phân loại](./knowledge/disclaimers/what-is-a-disclaimer.md) · [Disclaimer vs Waiver vs Terms](./knowledge/disclaimers/disclaimer-vs-waiver-vs-terms.md) · [Khung pháp lý (kèm giới hạn phạm vi US/EU & nguồn VN)](./knowledge/disclaimers/regulatory-and-disclosure-frameworks.md) · [UX Disclaimer](./knowledge/disclaimers/writing-and-ux-disclaimer-frameworks.md)
- **`knowledge/tldr-fnb-case-study/`** — khung chưng cất TL;DR cho case study F&B.
- **`knowledge/web-ui-ux-mobile-first/`** — chuẩn UX mobile-first, WCAG 2.2, Core Web Vitals & visual essay.
- **`knowledge/business-case-study-writing/`** — stack 4 tầng viết phân tích kinh doanh.

---

## 5. Chạy Local & Kiểm Định

```sh
# Xem trực tiếp trên máy
python3 -m http.server 8000

# Bộ kiểm thử ngược (chặn dữ liệu rác — 22/22 test)
python3 .agents/skills/fnb-case-study-orchestrator/scripts/test_gates_negative.py

# Kiểm định liên hoàn (chạy mặc định đủ Stage 1..6) + Design System (DS-R01..16)
for slug in every-half highlands-coffee every-half-mplaza; do
  node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
    --run-manifest "case-study/${slug}/${slug}.pipeline-run.json"
  python3 case-study/_design-system/scripts/verify_design_system.py --slug "${slug}"
done
```

---

## 6. Nguyên Tắc Bằng Chứng & Miễn Trừ Trách Nhiệm

- **Hệ thống nhãn bằng chứng 3 tầng:** `[T1: Fact]` (chứng từ/công bố sơ cấp), `[T2: Proxy]` (tham chiếu thị trường), `[T3: Assumption]` (giả định mô hình cần kiểm chứng thực địa).
- **Minh bạch hình ảnh:** Tranh minh họa *Japanese Ink & Warm Watercolor* được tạo bằng AI và tách biệt hoàn toàn với số liệu thực tế.
- **Miễn trừ trách nhiệm:** Nghiên cứu độc lập không nhận tài trợ; không phải báo cáo tài chính đã kiểm toán, không cấu thành tư vấn đầu tư hay tư vấn pháp lý, và không loại trừ các quyền theo luật định tại Việt Nam.
