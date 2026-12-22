---
name: fnb-visual-essay-copy-structure
description: >-
  Stage 5 of the F&B Case Study pipeline. Structures a mobile-first Visual Essay script
  modeled on The Pudding (or Working Dossier via Step 0 routing) using the 4-layer business
  case study writing stack (Answer-First Pyramid, Action Titles, ABT narrative tension,
  Toulmin Grounds-Warrant-Claim-Qualifier-Rebuttal, Given-New transitions, TL;DR derived
  last from finished body, Main Narrative vs Appendix separation), strictly applying
  design-os-vietnamese and Analytic Rubric v1.1 (C1-C6 >= 3.00/4.00). Enforces MG-08,
  MG-09, HG-06 (validate_copy.py --strict with 0 errors, 0 PLAIN006, 0 PLAIN007), and HUM-05.
---

# Stage 5: Visual Essay Copy & Structure (`fnb-visual-essay-copy-structure`)

Skill chuyển hóa bộ báo cáo tài chính & chứng từ từ Stage 1–3 thành **kịch bản Visual Essay chuẩn The Pudding** *(hoặc Working Dossier theo Step 0)* viết bằng tiếng Việt tự nhiên, mạch lạc, gắn chặt một luận điểm trung tâm duy nhất cho cộng đồng LinkedIn và độc giả đại chúng.

* Nguồn chuẩn bắt buộc đọc & tuân thủ trực tiếp:
  * **Ngôn ngữ & giọng văn:**
    * `/Users/apple/.gemini/config/plugins/design-os-vietnamese/shared/references/long-form-and-voice-over.md`
    * `/Users/apple/.gemini/config/plugins/design-os-vietnamese/skills/vn-design-system-ux/SKILL.md`
  * **Lý thuyết cấu trúc bài dài & Rubric hiệu chuẩn:**
    * `knowledge/business-case-study-writing/` *(stack 4 tầng, quy tắc chưng cất TL;DR sau cùng, tách Main Narrative khỏi Appendix)*
    * `case-study/_standards/essay-structure-analytic-rubric.md` *(v1.1: Step 0 routing + Analytic Rubric 6×4 `C1–C6` + Dossier Checklist `D1–D6`)*
* Hợp đồng đầu ra JSON (`v1.0.0`, tương thích ngược): [resources/stage5-copy-contract.json](./resources/stage5-copy-contract.json)
* Hard Gate Linter Wrapper (`HG-06` + Structure Advisory): [scripts/verify_essay_copy.py](./scripts/verify_essay_copy.py)

---

## 1. Step 0 — Phân loại tài liệu trước khi viết

| Loại tài liệu | Khi nào dùng | Bộ chấm cấu trúc |
| :--- | :--- | :--- |
| **A. `visual_essay`** *(mặc định Stage 5)* | Kể câu chuyện đầu → cuối nhằm giải mã/thuyết phục 1 luận điểm cho độc giả đại chúng hoặc LinkedIn. | **Analytic Rubric v1.1 (`C1–C6`)**, mục tiêu **`>= 3,00 / 4,00`**, không có `C1`/`C2` mức `1`. |
| **B. `working_dossier`** *(hồ sơ dự toán nội bộ)* | Bảng tính CapEx, OpEx, menu, P&L, chứng từ để tra cứu/kiểm toán quyết định. | **Dossier Checklist (`D1–D6`)**, mục tiêu **`0 Fail`**, tối đa `1 Partial`. Đẩy bảng thô `> 15` dòng xuống `Phụ lục A–D`. |

---

## 2. Quy Trình Viết 7 Bước Theo Stack 4 Tầng (Chống Rời Rạc)

1. **Khóa `C1` — Macro-Thesis & *Answer-First*:** Viết `H1 + Deck` thành **1 câu khẳng định duy nhất** có góc nhìn và hệ quả (*stakes*). **Không** mở `H1` bằng câu hỏi `"Vì sao...?"` hay nhãn mục lục chung chung.
2. **Dựng xương sống `C2` — *Action Titles*, *MECE* & Phạm vi:** Viết toàn bộ `H2/H3` và `.viz-static-title` thành câu khẳng định mang phát hiện (không dùng topic label kiểu `"Một đồng doanh thu đi về đâu?"` hay `"Năm bảng tính chi tiết..."`). Kiểm tra **Titles-Only Test**: đọc riêng chuỗi tiêu đề phải kể trọn đúng số trụ đã hứa ở `H1`, không trùng lặp giữa hai hồi.
3. **Tách Thân bài vs. Phụ lục:** Chỉ giữ biến số quyết định trong thân bài. Đẩy bảng nguyên liệu/CapEx/menu thô, phương pháp `[T1/T2/T3]`, minh bạch AI và SOP chi tiết sang **`Phụ lục`** (`#method` hoặc file liên kết ngoài như `service-blueprint/`).
4. **Tạo lực kéo `C3` — *ABT* & `Chốt Hồi`:** Mở bài bằng 1 cảnh cụ thể rồi chốt mỗi hồi bằng **`Chốt Hồi X`** đi đủ nhịp `Bối cảnh (And)` → `Nghịch lý thật (But)` → `Hệ quả (Therefore)` dẫn thẳng sang hồi kế tiếp. Kết bài phải quay lại cảnh mở đầu và nêu điều kiện làm luận điểm mất hiệu lực.
5. **Nối kín `C4` — *Toulmin* & Rào đón:** Với **mọi luận điểm trụ chính**, đủ `Grounds → Warrant (vì sao số này dẫn tới kết luận kia) → Claim`, gắn `Qualifier` cạnh giả định (`[T2/T3]`) và ít nhất 1 `Rebuttal` định lượng/cạnh tranh ngay chỗ dễ bị hoài nghi nhất. Với mục bổ trợ chưa có số kiểm toán, phải ghi rõ đó là giả thuyết `[T3]`.
6. **Gắn cầu nối `C5` — *Given-New* cho thẻ ngắn mobile:** Đầu mỗi `Act`/`Step` *(chỉ cần 1 câu ngắn với card kiểu The Pudding)* bám lại biến số cũ (*Given*) rồi mới đưa biến số mới (*New*), cấm khởi động lạnh khi ghép mục mới.
7. **Viết `#tldr` SAU CÙNG (`C6`):** **Không** viết `#tldr` trước khi hoàn tất 100% thân bài. Chưng cất `#tldr` từ chuỗi *Action Titles* + kết luận + giới hạn/rủi ro của thân bài đã khóa, rồi đồng bộ **1-1** giữa `04-essay-script.md` và `index.html` *(kể cả title động trong `app.js`)*.

---

## 3. Khung Chuẩn The Pudding (Tham Chiếu Nhịp Đọc)

1. **Hồi 0 — Hero & Intro (`max-width: 600px`, ~120–180 từ):** `H1` *Answer-First* + `Deck` 2–3 con số cứng + cảnh cụ thể tại quầy + `#tldr` (chưng cất sau cùng) + `#disclaimer`.
2. **Hồi 1 — Mẫu vật thật (thẻ chứng từ `#fffcee`):** Giải mã bill POS / `MCCQT` 23 ký tự + nút `(+)` + **`Chốt Hồi 1`**.
3. **Hồi 2 — Phân rã kinh tế & Mad-Libs (Sunburst/Spotlight):** 100 đồng doanh thu + các đòn bẩy đơn vị + **`Chốt Hồi 2`**.
4. **Hồi 3 — Quy mô, Unit Chart & Điều kiện biên:** Mạng lưới cửa hàng, bù trừ biến thể, nén `G&A`, dòng tiền/rủi ro + **`Chốt Hồi 3`**.
5. **Hồi 4+ — Đối chuẩn, Phản biện, Kết luận & Phụ lục:** So sánh doanh nghiệp niêm yết (lưu ý khác biệt cơ cấu nhượng quyền nếu có), rủi ro/điều kiện bác bỏ, Kết luận khép vòng + **`Phụ lục` (`#method`)** gồm 3 tầng `[T1/T2/T3]` và **minh bạch tranh AI**.

*(Khuyến nghị `8–14` Steps cho bài mới; các bài sẵn có nhiều hơn như `every-half` với `17` view vẫn giữ hợp lệ nếu không thừa mục và đạt `C2 >= 3`.)*

---

## 4. Kiểm Định Medium Gate, Rubric & Hard Gate

* **`MG-08` (Nhịp đọc The Pudding & Plain Vietnamese):** Mỗi Step Card `10–135 từ`; heading là câu *Action Title*; thuật ngữ giải thích lần đầu; rào đón `[T2/T3]` đặt cạnh số liệu; rà lại cảnh báo `PLAIN001`.
* **`MG-09` (Print Test):** Bỏ qua mọi tương tác click/slider, câu chuyện và luận điểm vẫn đủ nghĩa 100%.
* **Rubric Self-Audit (`v1.1`):** Tự chấm (hoặc giao reviewer độc lập) theo `case-study/_standards/essay-structure-analytic-rubric.md`: `visual_essay` cần **`>= 3,00 / 4,00`** (`C1, C2 >= 2`), `working_dossier` cần **`0 Fail`**, tối đa `1 Partial`.
* **`HG-06` (Vietnamese Copy Linter + Structure Advisory):** Chạy:
  ```sh
  python3 .agents/skills/fnb-visual-essay-copy-structure/scripts/verify_essay_copy.py \
    --project-dir "<project-dir>"
  ```
  Bắt buộc **`0 error(s)`**, **`0 PLAIN006`**, **`0 PLAIN007`**. Đọc kỹ dòng `Structure advisory:` để bắt `H1` dạng câu hỏi, thiếu `04-essay-script.md`, thiếu `Chốt Hồi`, hoặc thiếu điểm Rubric trong `stage5-copy.json`.
* Dừng ở **Soft Gate `HUM-05`** để user duyệt kịch bản, điểm rubric và giọng văn trước khi code HTML/CSS/JS.

---

## 5. Agent Rules & DON'T

### DO
- Dùng "số sắc, chữ điềm đạm": tối đa 2 con số kèm đơn vị/câu, giải thích cơ chế nhân quả (`Warrant`) ở câu kế tiếp.
- Giữ microcopy nút bấm `<= 24 ký tự`, tab `<= 18 ký tự`, không dùng `bạn`/`vui lòng` thừa trên nút điều khiển hay tiêu đề phụ lục.
- Dùng `1 là… 2 là… 3 là…` thay cho `(1)… (2)… (3)…` khi liệt kê trong câu để giữ `PLAIN007 = 0`.

### DON'T
- Không dùng tính từ phóng đại (*"thần kỳ"*, *"cú lừa"*, *"luật thép"*, *"số 1"*, *"khủng"*, *"duy nhất"* — kiểm tra thêm `LAW001`).
- Không dùng câu bị động dịch máy (*"được thiết kế bởi"*, *"việc ... là ..."*) hay dấu gạch ngang `—` chêm ý giữa câu (`PLAIN006`).
- Không viết `#tldr` theo kiểu nhá hàng tách rời hoặc hứa điều thân bài chưa chứng minh.
- Không nhét bảng thô `> 15` dòng vào giữa mạch đọc của `working_dossier` trước điểm hòa vốn.
