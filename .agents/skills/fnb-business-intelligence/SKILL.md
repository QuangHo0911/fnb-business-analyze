---
name: fnb-business-intelligence
description: >-
  Stage 1 of the F&B Case Study pipeline. Investigates any F&B brand's legal entity (tax code,
  charter capital, founding shareholders), funding history & investor thesis, customer segments,
  positioning white space, real-estate store variants, and public financial anchors. Enforces
  MG-01 (multi-source reconciliation & corrections log), HG-02a (scripts/verify_stage1_profile.mjs),
  and Soft Gate HUM-01.
---

# Stage 1: F&B Business Intelligence (`fnb-business-intelligence`)

Skill điều tra nền tảng doanh nghiệp F&B — biến một cái tên thương hiệu thành **hồ sơ chiến lược + danh mục mặt bằng (Variants) + các mỏ neo tài chính sơ cấp** trước khi đi sâu vào hóa đơn và mô hình P&L.

* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/stage1-profile-contract.json](./resources/stage1-profile-contract.json)
* Hard Gate Validator (`HG-02a`): [scripts/verify_stage1_profile.mjs](./scripts/verify_stage1_profile.mjs)

---

## 1. Quy Trình Thực Thi

1. **Pháp nhân & Lịch sử vốn (`[T1: Fact]`):** Tra cứu tên công ty đầy đủ, mã số thuế (MST), ngày thành lập, người đại diện pháp luật, lịch sử tăng vốn điều lệ, cổ đông sáng lập và các vòng gọi vốn (số tiền, nhà đầu tư, quy mô cửa hàng tại mỗi vòng, định giá ước tính nếu chưa công bố).
2. **Định vị, Khách hàng & Lợi thế cấu trúc:** Xác định khoảng trống thị trường (White Space), tệp khách mục tiêu kèm dẫn chứng, cơ cấu nguồn thu (Bán lẻ tại quán, B2B, CPG, Nhượng quyền) và đối thủ so sánh trực tiếp.
3. **Danh mục Mặt bằng (Portfolio Variants):** Quét toàn bộ danh sách cửa hàng chính thức trên website thương hiệu và phân nhóm thành **3–6 biến thể mặt bằng** có cấu trúc dòng tiền/giờ mở cửa khác nhau (ví dụ: *Office Lobby*, *Shophouse*, *Townhouse/Flagship*, *Mall*, *Hospitality/Kiosk*).
4. **Mỏ neo tài chính & Medium Gate `MG-01`:**
   - Thu thập mọi mỏ neo từ quỹ đầu tư/báo chí/BCTC đại chúng (tăng trưởng doanh thu YoY, biên lãi gộp, biên cửa hàng, điểm Google rating, thiết bị/vùng nguyên liệu).
   - **Bắt buộc (`MG-01`):** Đối chiếu >= 2 nguồn độc lập cho các mốc quan trọng; mọi sai khác giữa nguồn cũ/mới (như số quán hoặc diện tích vùng trồng thực tế vs mục tiêu) ghi vào mục **Nhật ký Đính chính (Corrections Log)**.
5. **Xuất file & Kiểm định:**
   - Ghi `<project-dir>/00-business-profile.md` và `<project-dir>/contracts/stage1-profile.json`.
   - Chạy Hard Gate:
     ```sh
     node .agents/skills/fnb-business-intelligence/scripts/verify_stage1_profile.mjs \
       --project-dir "<project-dir>"
     ```
   - Trình bày tóm tắt 1 màn hình dừng ở **Soft Gate `HUM-01`** để user duyệt luận điểm & danh mục Variants.

---

## 2. Agent Rules & DON'T

### DO
- Gắn rõ tầng bằng chứng `[T1: Fact]` / `[T2: Proxy]` / `[T3: Assumption]` ngay từ Stage 1.
- Đếm lại tổng số cửa hàng trực tiếp từ trang Locations chính thức thay vì tin bài báo cũ.

### DON'T
- Không gộp số liệu mục tiêu dài hạn (target) thành số thực tế hiện tại.
- Không bỏ qua bước lập danh mục Variants mặt bằng (vì Stage 2 & Stage 3 dựa vào đây để tính doanh thu & thuê nhà).
