---
name: fnb-visual-essay-copy-structure
description: >-
  Stage 5 of the F&B Case Study pipeline. Structures a 4-Act, 10-Step mobile-first Visual Essay
  script modeled on The Pudding (Hero Hook -> Concrete Receipt Artifact -> Sunburst & Mad-Libs ->
  Store Unit Chart & Scale Leverage -> Benchmark & 3-Tier Methodology), strictly applying
  design-os-vietnamese (long-form-and-voice-over.md + vn-design-system-ux) for natural Vietnamese
  LinkedIn/general-audience prose. Enforces MG-08, MG-09, HG-06 (validate_copy.py --strict with
  0 errors, 0 PLAIN006, 0 PLAIN007), and HUM-05.
---

# Stage 5: Visual Essay Copy & Structure (`fnb-visual-essay-copy-structure`)

Skill chuyển hóa bộ báo cáo tài chính & chứng từ từ Stage 1–3 thành **kịch bản Visual Essay 4 Hồi — 10 Steps chuẩn The Pudding** viết bằng tiếng Việt tự nhiên, sắc sảo cho cộng đồng LinkedIn và độc giả đại chúng.

* Skill bắt buộc đọc & tuân thủ trực tiếp:
  * `/Users/apple/.gemini/config/plugins/design-os-vietnamese/shared/references/long-form-and-voice-over.md`
  * `/Users/apple/.gemini/config/plugins/design-os-vietnamese/skills/vn-design-system-ux/SKILL.md`
* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/stage5-copy-contract.json](./resources/stage5-copy-contract.json)
* Hard Gate Linter Wrapper (`HG-06`): [scripts/verify_essay_copy.py](./scripts/verify_essay_copy.py)

---

## 1. Công Thức 4 Hồi — 10 Steps Chuẩn The Pudding

1. **Hồi 0 — Hero & Intro (`max-width: 600px`, ~120–180 từ):**
   - **H1 mang luận điểm**, không lấy ví dụ nhỏ làm tiêu đề.
   - **Deck 1–2 câu** chứa 2–3 con số cứng.
   - **Mở bài bằng 1 cảnh cụ thể** người đọc thấy ngay (tờ bill lúc mấy giờ, tại quán nào) trước khi nêu bức tranh tổng.
2. **Hồi 1 — Mẫu vật thật (`Steps 0–1`, thẻ chứng từ `#fffcee`):**
   - Step 0: Giải mã 1 tờ hóa đơn bán lẻ thật tại quầy.
   - Step 1: Phóng ra sản lượng toàn chuỗi (mã thuế MTT / lưu lượng đơn) + nút bấm mở định nghĩa **`(+)`** tại chỗ.
3. **Hồi 2 — Phân rã kinh tế & Mad-Libs (`Steps 2–6`, Sunburst + Spotlight):**
   - Step 2: 100 đồng doanh thu đi về đâu (khớp màu inline pill ↔ biểu đồ).
   - Step 3–5: 3 đòn bẩy cấu trúc cốt lõi (COGS/chuỗi cung ứng, đòn bẩy ngược trực giác, mặt bằng/nhân sự).
   - Step 6: Mở khóa câu **Mad-Libs tương tác** + bảng tóm tắt các variants.
4. **Hồi 3 — Biểu đồ Đơn vị & Quy mô (`Steps 7–10`, Unit Chart `1 ô = 1 quán`):**
   - Step 7–8: Toàn bộ mạng lưới cửa hàng & sự bù trừ giữa các nhóm mặt bằng.
   - Step 9: Đòn bẩy quy mô (nén G&A khi tăng số quán → hòa vốn tập đoàn).
   - Step 10: Dòng tiền mở rộng, vốn lưu động & lời mời tự khám phá từng ô cửa hàng.
5. **Hồi 4 — Outro, Benchmark & Về dữ liệu (`max-width: 600px`):**
   - So sánh đối chuẩn với doanh nghiệp niêm yết (Starbucks FY2024 hoặc đối thủ đầu ngành).
   - Rủi ro chặng tiếp theo + mục **Về dữ liệu & Phương pháp** minh bạch 3 tầng `[T1/T2/T3]` và **ghi rõ nguồn tạo tranh minh họa AI**.

---

## 2. Kiểm Định Medium Gate & Hard Gate

* **`MG-08` (Nhịp đọc The Pudding & Plain Vietnamese):** Mỗi Step Card dài `10–135 từ`; mọi heading/caption là câu đầy đủ mang luôn phát hiện; thuật ngữ giải thích ngay lần đầu; rào đón đặt cạnh số liệu; rà lại cảnh báo `PLAIN001` cho các câu quá dài.
* **`MG-09` (Print Test):** Khi bỏ qua mọi tương tác click/slider, câu chuyện và luận điểm vẫn đủ nghĩa 100%.
* **`HG-06` (Vietnamese Copy Linter):** Chạy:
  ```sh
  python3 .agents/skills/fnb-visual-essay-copy-structure/scripts/verify_essay_copy.py \
    --project-dir "<project-dir>"
  ```
  Bắt buộc **`0 error(s)`**, **`0 PLAIN006`**, **`0 PLAIN007`**.
* Dừng ở **Soft Gate `HUM-05`** để user duyệt kịch bản & giọng văn trước khi code HTML/CSS/JS.

---

## 3. Agent Rules & DON'T

### DO
- Dùng "số sắc, chữ điềm đạm": tối đa 2 con số kèm đơn vị/câu, ý nghĩa đặt ở câu tiếp theo bằng tiếng Việt đời thường.
- Giữ microcopy nút bấm `<= 24 ký tự`, tab `<= 18 ký tự`, không dùng `bạn`/`vui lòng` thừa trên nút điều khiển.

### DON'T
- Không dùng tính từ phóng đại (*"thần kỳ"*, *"cú lừa"*, *"luật thép"*, *"số 1"*, *"khủng"*).
- Không dùng câu bị động dịch máy (*"được thiết kế bởi"*, *"việc ... là ..."*) hay dấu gạch ngang `—` chêm ý giữa câu (`PLAIN006`).
