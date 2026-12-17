# Case Study Illustration Style Guide — Japanese Ink & Warm Watercolor

> **Trạng thái:** Chuẩn hình ảnh cố định cho toàn bộ series Case Study trong `/Users/apple/fnb-business-analyze/case-study/`  
> **Phong cách khóa chuẩn:** **Japanese Ink & Warm Watercolor** *(cảm hứng: Mateusz Urbanowicz · Popeye Magazine · Studio Ghibli slice-of-life)*  
> **Cập nhật:** 17/12/2026

---

## 0. Quy tắc Bắt buộc trước khi Tạo ảnh (Rule 0 — Brand Visual DNA Gate)

**TUYỆT ĐỐI KHÔNG tạo hình minh họa chung chung kiểu stock khi case study nói về một thương hiệu cụ thể.** Trước khi viết bất kỳ prompt vẽ ảnh nào, bắt buộc thực hiện đủ 3 bước sau:

1. **Tìm Brand Guideline chính thức:** Tra cứu brand guideline, bộ nhận diện thương hiệu trên website chính thức hoặc bài công bố của studio thiết kế (Behance, ArchDaily, tạp chí kiến trúc/đồ họa).
2. **Reverse Engineer từ ảnh thật (nếu không có Brand Guideline công khai):** Mở trực tiếp website của thương hiệu (CSS palette, danh mục sản phẩm) và ảnh chụp thực tế cửa hàng/sản phẩm/nhân sự để lập hồ sơ **`brand-visual-dna.md`** gồm 5 trục:
   - **Màu nhận diện thật (HEX):** Màu chủ đạo, màu nền và 2–3 màu nhấn thật của thương hiệu (tách bạch với concept của sinh viên/dự án chưa triển khai).
   - **Kiến trúc & Vật liệu đặc trưng:** Quầy bar, tường, sàn, ánh sáng, mái hiên, biển hiệu đặc thù theo từng mô hình điểm bán.
   - **Đồng phục & Con người:** Màu áo, màu tạp dề, phụ kiện thực tế của nhân viên.
   - **Sản phẩm & Bao bì triển khai thật:** Hình dáng ly, nắp, tem dán, hộp/túi đóng gói, màu sắc theo dòng sản phẩm.
   - **Thiết bị / Đạo cụ nhận diện:** Máy móc, công cụ làm nên dấu ấn thương hiệu.
3. **Hòa quyện Brand DNA × House Style:** Đưa toàn bộ chi tiết vật lý và bảng màu nhấn thật của thương hiệu vào khung nét vẽ **Japanese Ink & Warm Watercolor** (mép tan mềm vào `#F9F9F9`, không chữ/logo bị AI bóp méo) để tranh vừa mang đúng hồn thương hiệu, vừa giữ trọn sự đồng bộ của cả series case study.

---

## 1. Bản sắc Thị giác (Visual DNA)

Phong cách này cân bằng đúng giữa **tính chân thực (semi-realistic)** của kiến trúc, sản phẩm, bối cảnh kinh doanh với **sự ấm áp, gần gũi (approachable comic)** của nét vẽ tay:

1. **Nét vẽ (Linework):** Bút mực đen/nâu đậm mảnh, đều tay, sạch sẽ (không đánh bóng đen kịt, không nét gạch thô kiểu truyện tranh hành động).
2. **Chất màu (Color Wash):** Màu nước vẽ tay trong trẻo (*luminous warm watercolor wash*) trên giấy vân nhẹ (*gentle cold-press paper grain*), ánh nắng xiên dịu tạo chiều sâu đời thường.
3. **Bố cục mép tranh (Soft Vignette Fade):** Các mép tranh tan mềm tự nhiên vào nền trắng ngà **`#F9F9F9`** — tuyệt đối **không đóng khung đen chữ nhật cứng** để khi đặt lên trang web Visual Essay (kèm CSS `mix-blend-mode: multiply`), tranh hòa liền mạch vào trang giấy web.
4. **Bảng màu ấm đặc trưng:**
   - Nền giấy web: `#F9F9F9`
   - Gỗ ấm / nắng sáng / đất: `#D9A773`, `#C88A55`, `#F5BA84`
   - Xanh lá thực vật / tạp dề / thiên nhiên: `#4A6B53`, `#7E9A7C`
   - Trung tính kiến trúc / bê tông sáng / áo sơ mi: `#E8E2D8`, `#A8B2B8`, `#2E2A27`
5. **Quy tắc cấm tuyệt đối (Hard Negative Rules):**
   - **KHÔNG** chữ, chữ số, biển hiệu, logo thương hiệu hay watermark trong ảnh (mọi chữ và số liệu đều đặt bằng HTML/SVG chuẩn tiếng Việt để không bị lỗi font AI).
   - **KHÔNG** bóng 3D photorealistic, ánh đèn neon, màu bão hòa chói mắt hay gương mặt hoạt hình cường điệu.

---

## 2. Quy chuẩn Tích hợp lên Website (The Pudding Layout `#F9F9F9`)

- **Tỷ lệ khung hình:**
  - Ảnh bìa **Hero & Open Graph (`og:image`)**: `16:9` (resize về `1200×675` hoặc `1280×720`, nén JPEG chất lượng 82–85, dung lượng `< 180 KB`).
  - Ảnh **Spot Illustration chia nhịp giữa các hồi**: `16:9` hoặc `3:2`, đặt tối đa `max-width: 680px` căn giữa trên nền `#F9F9F9`.
- **CSS chuẩn hòa nền giấy:**
  ```css
  .editorial-figure {
    max-width: 680px;
    margin: 2.5rem auto;
    padding: 0 16px;
  }
  .editorial-figure img {
    width: 100%;
    height: auto;
    display: block;
    mix-blend-mode: multiply; /* Làm nền trắng ngà tan hoàn toàn vào #f9f9f9 */
  }
  .editorial-figure figcaption {
    font-family: 'Be Vietnam Pro', sans-serif;
    font-size: 0.8rem;
    color: #555;
    margin-top: 0.65rem;
    line-height: 1.5;
  }
  ```
- **Ghi nguồn minh bạch (`design-os-vietnamese`):** Trong phần *Về dữ liệu & Phương pháp* của mọi bài case study, ghi rõ tranh minh họa được tạo bằng công cụ AI (nêu tên công cụ/model) để tách biệt hoàn toàn với số liệu & chứng từ thực địa.

---

## 3. Master Prompt Template (Tái sử dụng cho mọi Case Study sau này)

Luôn điền `[BRAND VISUAL DNA]` từ bước Rule 0 trước khi thay `[MÔ TẢ BỐI CẢNH CASE STUDY]`:

```text
Generate a 16:9 editorial illustration.

Style: Japanese urban slice-of-life ink and watercolor editorial illustration inspired by Mateusz Urbanowicz and Popeye magazine. Delicate, refined fine dark-charcoal pen linework paired with luminous, airy, warm hand-painted watercolor washes and subtle cold-press paper grain. Semi-realistic architectural and everyday object proportions with warm, gentle, approachable comic human warmth (clean and refined, never rough, never cartoony-exaggerated, never 3D photorealistic). Soft natural light, with soft organic watercolor edges fading naturally into a clean `#F9F9F9` off-white background (NO hard rectangular border).

Brand Visual Direction (from real brand audit): [MÀU NHẬN DIỆN HEX CHỦ ĐẠO & MÀU NHẤN, VẬT LIỆU KHÔNG GIAN THẬT, ĐỒNG PHỤC/TẠP DỀ THẬT, KIỂU DÁNG LY/BAO BÌ/HỘP THẬT CỦA THƯƠNG HIỆU].

Scene: [MÔ TẢ BỐI CẢNH CASE STUDY CỤ THỂ — nhân vật người Việt hiện đại, không gian & sản phẩm khớp Brand Visual Direction ở trên, ánh sáng tự nhiên đời thường].

Strict constraints: ZERO text, ZERO letters, ZERO numbers, ZERO brand logos, ZERO signage lettering, ZERO watermarks anywhere in the image.
```
