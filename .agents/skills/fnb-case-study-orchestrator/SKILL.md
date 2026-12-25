---
name: fnb-case-study-orchestrator
description: >-
  Orchestrates end-to-end financial analysis, forensic demand research, brand visual DNA
  reverse-engineering, and mobile-first Visual Essay web publishing (The Pudding style,
  GitHub Pages ready) for any F&B business. Composes existing skills (design-os-vietnamese,
  product-designer) and chains 6 stage skills: fnb-business-intelligence (Stage 1),
  fnb-forensic-demand-pricing (Stage 2), fnb-bottom-up-financial-model (Stage 3),
  fnb-brand-visual-dna-art (Stage 4), fnb-visual-essay-copy-structure (Stage 5), and
  fnb-visual-essay-web-qa (Stage 6). Enforces 6 Human Soft Gates (HUM-01..HUM-06),
  10 Agent Medium Gates (MG-01..MG-10), and 12 executable Hard Gates via
  scripts/verify_fnb_case_study_run.mjs --verify-downstream.
---

# F&B Case Study Visual Essay Orchestrator (`fnb-case-study-orchestrator`)

Skill điều phối trọn gói **từ tên thương hiệu F&B đến bộ Báo cáo Tài chính 3 bảng + Source Register 3 tầng + Trang Visual Essay Mobile-First chuẩn The Pudding (Deploy GitHub Pages)** — tái sử dụng trực tiếp **`design-os-vietnamese`**, **`product-designer`**, và bộ chuẩn kế toán trong **`knowledge/fnb-business-finance/`**.

* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/fnb-pipeline-run-contract.json](./resources/fnb-pipeline-run-contract.json)
* Checklist Soft Gate & Medium Gate tổng thể: [references/soft-gate-checklist.md](./references/soft-gate-checklist.md)
* Script khởi tạo thư mục dự án mới: [scripts/init_fnb_case_study.mjs](./scripts/init_fnb_case_study.mjs)
* Chained Hard Gate Validator (`HG-01` + `HG-12`, chạy mặc định toàn bộ validator con): [scripts/verify_fnb_case_study_run.mjs](./scripts/verify_fnb_case_study_run.mjs)
* Negative Regression Test Suite (chặn dữ liệu rác): [scripts/test_gates_negative.py](./scripts/test_gates_negative.py)
* Skill có sẵn được compose trực tiếp (0 trùng lặp, không hardcode đường dẫn máy cá nhân):
  * `design-os-vietnamese` (`https://github.com/jangtrinh/design-os-vietnamese`, cài ở `~/.gemini/config/plugins/design-os-vietnamese/` hoặc trỏ qua biến môi trường `DESIGN_OS_VN_VALIDATOR`): `long-form-and-voice-over.md`, `vn-design-system-ux/SKILL.md`, `shared/scripts/validate_copy.py`
  * `product-designer` (`~/.gemini/config/skills/product-designer/SKILL.md`)
* 6 Stage Skills được điều phối:
  1. `.agents/skills/fnb-business-intelligence/SKILL.md`
  2. `.agents/skills/fnb-forensic-demand-pricing/SKILL.md`
  3. `.agents/skills/fnb-bottom-up-financial-model/SKILL.md`
  4. `.agents/skills/fnb-brand-visual-dna-art/SKILL.md`
  5. `.agents/skills/fnb-visual-essay-copy-structure/SKILL.md`
  6. `.agents/skills/fnb-visual-essay-web-qa/SKILL.md`

---

## 1. 3 Chế Độ Điều Phối (`pipelineConfig.mode`)

| Mode | Luồng chạy | Khi nào dùng |
| :--- | :--- | :--- |
| **`full_staged`** *(Mặc định)* | Chạy tuần tự `Stage 1 → 2 → 3 → 4 → 5 → 6`, dừng xin duyệt ở từng Human Soft Gate (`HUM-01` → `HUM-06`). | Mọi dự án case study F&B mới cần ra trọn bộ BCTC + Website Visual Essay deploy GitHub Pages. |
| **`analysis_only`** | Chạy `Stage 1 → 2 → 3` và dừng sau `HUM-03`. | Khi user chỉ cần phân tích mô hình kinh doanh, soi hóa đơn và lập bộ BCTC + CSV (chưa cần dựng web). |
| **`resume_stage`** | Nhảy thẳng vào 1 chặng bất kỳ (`--from stage2` cập nhật bill thực địa mới, `--from stage4` vẽ lại tranh, `--from stage6` chỉnh UI). | Khi cập nhật số liệu thực tế sau Channel Check hoặc tinh chỉnh cục bộ một phần. |

---

## 2. Hệ Thống 3 Tầng Gate

| Tầng Gate | Cơ chế thực thi | Yêu cầu bắt buộc |
| :--- | :--- | :--- |
| **Soft Gate (Human duyệt từng step — Mức chặt)** | Dừng ở `HUM-01` → `HUM-06`, trình bày tóm tắt 1 màn hình + link file/ảnh xem trực tiếp | Khi `readyToPublish: true`, bắt buộc `approvalMode: "human_gate"`, mọi `HUM-*` là `"approved"` kèm `approvedBy`, `approvedAt >= createdAt` (cho phép **Stage 4 & Stage 5 song song** sau Stage 3), và `artifactHashes` (SHA-256). Chế độ `auto_approved` chỉ dùng cho bản nháp (`readyToPublish: false`). |
| **Medium Gate (`MG-01` → `MG-10`)** | Agent tự kiểm phản biện, đối chiếu chéo & soi mắt ảnh bằng `read_file` | Ghi kết quả đạt/chưa đạt vào JSON contract của từng stage trước khi trình Human duyệt (xem [references/soft-gate-checklist.md](./references/soft-gate-checklist.md)). |
| **Hard Gate (`HG-01` → `HG-12`)** | Script validator tự động trả `exit 0` | Chạy từng validator ở mỗi stage và chạy nối chuỗi ở cuối bằng `verify_fnb_case_study_run.mjs --run-manifest <slug>.pipeline-run.json` (tự động gọi toàn bộ validator con). |

---

## 3. Quy Trình Điều Phối Step-by-Step

1. **Chặng 0 — Khởi tạo & Input Gate (`HG-01`):**
   ```sh
   node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
     --check-input --slug "<slug>" --brand "<Brand Name>" --mode full_staged --approval human_gate
   node .agents/skills/fnb-case-study-orchestrator/scripts/init_fnb_case_study.mjs \
     --dir "<project-dir>" --slug "<slug>" --brand "<Brand Name>"
   ```
2. **Stage 1 (`fnb-business-intelligence`) → PASS `verify_stage1_profile.mjs` → 🛑 `HUM-01`:**
   - Xuất `00-business-profile.md` + `contracts/stage1-profile.json`.
   - Hoàn thành `MG-01` (đối chiếu chéo đa nguồn & Corrections Log). Dừng xin user duyệt góc nhìn & danh mục Variants.
3. **Stage 2 (`fnb-forensic-demand-pricing`) → PASS `verify_stage2_demand.mjs` → 🛑 `HUM-02`:**
   - Xuất `01-demand-receipt-forensics.md` + `contracts/stage2-demand.json`.
   - Hoàn thành `MG-02` (khớp hóa đơn/POS/Google Maps, tách AOV lẻ vs B2B). Dừng xin user duyệt khung Sản lượng & AOV.
4. **Stage 3 (`fnb-bottom-up-financial-model`) → PASS `verify_financial_model.py` (`HG-03`, `HG-04`) → 🛑 `HUM-03`:**
   - Xuất `01-monthly-financial-statements.md`, `02-bottom-up-workings-and-assumptions.md`, `03-source-register-and-evidence-audit.md`, 3 file `data/*.csv`, `contracts/stage3-finance.json`.
   - Hoàn thành `MG-03..05` (Triangulation với mỏ neo nhà đầu tư/đối thủ, săn >=2 đòn bẩy ẩn, Sensitivity Matrix). Dừng xin user duyệt bộ BCTC & Source Register.
   - *(Nếu `mode === analysis_only`: chốt `pipeline-run.json`, chạy validator tới Stage 3 và bàn giao).*
5. **Stage 4 (`fnb-brand-visual-dna-art`) → PASS `verify_brand_art.mjs --check-files` (`HG-05`) → 🛑 `HUM-04`:**
   - Thực thi **Rule 0**: tạo `brand-visual-dna.md` từ website chính thức & ảnh chụp thật (`MG-06`).
   - Render 3 tranh màu nước đồng bộ (*Japanese Ink & Warm Watercolor*) vào `assets/` + **BẮT BUỘC mở xem từng ảnh bằng `read_file` (`MG-07`)**. Dừng xin user duyệt trực quan 3 tranh.
6. **Stage 5 (`fnb-visual-essay-copy-structure`) → PASS `verify_essay_copy.py` (`HG-06`) → 🛑 `HUM-05`:**
   - Áp dụng `design-os-vietnamese` viết `04-essay-script.md` + `contracts/stage5-copy.json` (4 Hồi — 10 Steps chuẩn The Pudding).
   - Hoàn thành `MG-08..09` (nhịp đọc 10–118 từ/step & Print Test) + PASS `validate_copy.py --strict` (`0 errors`, `0 PLAIN006`, `0 PLAIN007`). Dừng xin user duyệt kịch bản.
7. **Stage 6 (`fnb-visual-essay-web-qa`) → PASS `verify_design_system.py` (`DS-R01..14`) + `verify_web_qa.py` (`HG-07..11`) → Chained Gate (`HG-12`) → 🛑 `HUM-06`:**
   - **Bắt buộc tuân thủ Design System & Ontology chung (`R-001..R-011`):** nối trực tiếp `../_design-system/{tokens,essay,components}.css` (+ `local.css` riêng nếu có biểu đồ đặc thù), tra `query_design_system.py` trước khi dựng UI, chỉ dùng `Inter` (`R-011`), màu nhấn Navy `#000080` (`R-006`, cấm kéo màu brand Stage 4 vào web — `R-002`), và cấm thanh màu nhấn 1 cạnh (`R-010`).
   - Dựng `index.html`, `local.css`, `app.js`, `README.md`.
   - Chạy `python3 case-study/_design-system/scripts/verify_design_system.py --slug "<slug>"` (bắt buộc `14/14 PASS`) và tự chấm/chấm chéo bằng session Checker mới theo `case-study/_design-system/ontology/rubric-v1.md` (`min(C1..C4) >= 3`).
   - Chạy Playwright QA trên `1440×900`, `390×844`, `360×740` + **BẮT BUỘC soi ảnh chụp thực tế bằng `read_file` (`MG-10`)**.
   - Ghi `<slug>.pipeline-run.json` và chạy kiểm định liên hoàn:
     ```sh
     node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
       --run-manifest "<project-dir>/<slug>.pipeline-run.json" --verify-downstream
     ```
   - Trả `exit 0` mới bàn giao `HUM-06` sẵn sàng deploy GitHub Pages.

---

## 4. Agent Rules & DON'T (Tóm tắt bất biến)

### Agent Rules (DO)
1. **Evidence-First:** Mọi con số tài chính phải gắn nhãn `[T1: Fact]`, `[T2: Proxy]`, hoặc `[T3: Assumption]`.
2. **Host-Fact Verification:** Chỉ trích dẫn domain là "đã xác minh trực tiếp" khi có trong `BROWSER_HOST_FACTS`.
3. **Rule 0 Before Art:** Cấm tạo tranh trước khi có `brand-visual-dna.md` từ website/ảnh thật của thương hiệu.
4. **Accounting Rigor:** Luôn quy đổi Gross → Net Sales, tính đủ Loaded Labor (`>= 1.25×` lương gross), và cân đối `Assets === Liabilities + Equity`.
5. **Visual & Mobile Verification:** Bắt buộc tự soi bằng `read_file` mọi tranh AI sinh ra và mọi ảnh chụp Desktop/Mobile trước khi báo xong.

### Absolute DON'Ts
1. Không bịa số liệu nội bộ, không đoán chữ số mờ trên hóa đơn, không lấy AOV đơn B2B mua nhóm làm AOV bán lẻ.
2. Không bỏ qua bước dừng duyệt `HUM-01..06` khi ở chế độ `human_gate`.
3. Không vẽ ảnh stock chung chung hay ảnh AI 3D photorealistic; không để chữ méo/logo giả trong tranh; không giấu nguồn tranh AI.
4. Không dùng emoji Unicode thô làm icon UI, không nhồi bảng 5–7 cột tràn ngang trên mobile, không scrolljacking, không dùng `100vh` trần.
5. Không dùng từ phóng đại (*"thần kỳ"*, *"cú lừa"*, *"luật thép"*, *"số 1"*), không bật `readyToPublish: true` khi còn bất kỳ Hard Gate nào `FAIL`.
