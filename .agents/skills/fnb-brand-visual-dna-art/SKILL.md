---
name: fnb-brand-visual-dna-art
description: >-
  Stage 4 of the F&B Case Study pipeline. Enforces Rule 0 (Brand Visual DNA Gate): researches official
  brand guidelines or reverse-engineers the brand's live website CSS, deployed product packaging,
  barista/staff uniforms, cups, and real store architecture (separating deployed brand reality from
  student concepts) into brand-visual-dna.md. Then generates 3 cohesive 16:9 editorial illustrations
  in the locked house style (Japanese Ink & Warm Watercolor, Mateusz Urbanowicz / Popeye, soft fade
  into #F9F9F9, zero text/logos), optimizes them for web, and inspects every generated image via
  read_file. Enforces MG-06, MG-07, HG-05, and HUM-04.
---

# Stage 4: Brand Visual DNA & Watercolor Art (`fnb-brand-visual-dna-art`)

Skill bắt buộc thực thi **Rule 0 (Brand Visual DNA Gate)** trước khi sinh bất kỳ hình ảnh nào, đảm bảo bộ 3 tranh minh họa vừa giữ đúng ngôn ngữ **Japanese Ink & Warm Watercolor** cố định của toàn series, vừa phản ánh trung thực kiến trúc, màu thương hiệu, đồng phục và bao bì thật của thương hiệu F&B.

* Chuẩn phong cách cố định & Master Prompt Template: [references/watercolor-style-standard.md](./references/watercolor-style-standard.md)
* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/stage4-art-contract.json](./resources/stage4-art-contract.json)
* Hard Gate Validator (`HG-05`): [scripts/verify_brand_art.mjs](./scripts/verify_brand_art.mjs)

---

## 1. Quy Trình Thực Thi

1. **Rule 0 — Research Brand Visual DNA (`MG-06`):**
   - Tìm Brand Guideline chính thức hoặc bài công bố từ studio thiết kế nhận diện/kiến trúc.
   - Mở trực tiếp website chính thức (trích mã màu CSS HEX, trang sản phẩm, trang cửa hàng) và ảnh thực địa trên Google Images để lập `<project-dir>/brand-visual-dna.md` gồm 5 trục:
     1. Bảng màu HEX thật (màu nền, màu chủ đạo, 2–3 màu nhấn).
     2. Vật liệu & kiến trúc quán thật theo từng variant.
     3. Đồng phục & tạp dề nhân sự thực tế.
     4. Ly mang đi, ly tại quán, bao bì CPG triển khai thật.
     5. Thiết bị đặc trưng tại quầy/bếp/xưởng.
   - **Tách bạch concept sinh viên (`MG-06`):** Chỉ đưa vào DNA những yếu tố xác minh có mặt trên website chính thức hoặc ảnh chụp thật tại cửa hàng.
2. **Sinh bộ 3 tranh minh họa `16:9` qua `image-generator`:**
   - **Ảnh 1 (`Hero / OG Cover`):** Cảnh đời thường tiêu biểu nhất của thương hiệu (quầy bar, đồng phục thật, ly/nắp/tem thật, kệ bao bì thật).
   - **Ảnh 2 (`Mid-Article Concept / Variants`):** Tranh đối chiếu 2 thái cực cốt lõi của mô hình (ví dụ: 2 biến thể mặt bằng ngày thường vs cuối tuần, hoặc quy trình vận hành).
   - **Ảnh 3 (`Outro / Value Chain`):** Hành trình chuỗi giá trị từ vùng nguyên liệu/bếp trung tâm đến sản phẩm đóng gói/tương lai mở rộng.
   - Mọi prompt phải giữ nguyên **Japanese Ink & Warm Watercolor** (mép màu nước tan mềm vào `#F9F9F9`, **ZERO text / letters / numbers / logos / watermarks**).
3. **Soi mắt Pixel (`MG-07`) & Tối ưu Web (`HG-05`):**
   - **BẮT BUỘC mở từng ảnh bằng `read_file` (`MG-07`)** để kiểm tra: không chữ méo/logo giả, đúng đồng phục/màu/bao bì trong `brand-visual-dna.md`, mép tranh tan mềm không có viền khung cứng.
   - Nén và resize về `1280×720` (`<= 500 KB/ảnh`) lưu vào `<project-dir>/assets/`.
4. **Chạy Hard Gate (`HG-05`) & Trình duyệt `HUM-04`:**
   ```sh
   node .agents/skills/fnb-brand-visual-dna-art/scripts/verify_brand_art.mjs \
     --project-dir "<project-dir>" --check-files
   ```
   - Dừng ở **Soft Gate `HUM-04`**, hiển thị 3 bức tranh trong artifact so sánh để user duyệt trước khi lên kịch bản và web.

---

## 2. Agent Rules & DON'T

### DO
- Ghi đầy đủ tên công cụ & model tạo ảnh để Stage 5/6 công bố minh bạch trong mục `#method`.
- Giữ tỷ lệ `16:9` đồng nhất để ảnh Hero dùng trực tiếp làm thẻ `<meta property="og:image">` khi chia sẻ LinkedIn.

### DON'T
- **KHÔNG** gọi `image-generator` khi chưa có `brand-visual-dna.md`.
- **KHÔNG** trích mã màu thương hiệu từ `brand-visual-dna.md` sang CSS/JS giao diện web (`R-002`): Brand Visual DNA chỉ dùng để sinh 3 tranh màu nước; màu UI web luôn lấy từ `case-study/_design-system/tokens.css` (Navy `#000080`).
- **KHÔNG** dùng ảnh AI photorealistic 3D bóng lộn hay nhồi chữ/logo vào prompt tạo ảnh.
