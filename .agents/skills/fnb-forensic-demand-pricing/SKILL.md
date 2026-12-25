---
name: fnb-forensic-demand-pricing
description: >-
  Stage 2 of the F&B Case Study pipeline. Performs forensic demand and pricing investigation:
  identifies the POS & e-invoice stack, collects public POS thermal bills (Receipt Hack) and
  cash-register VAT e-invoices (MCCQT 23-char sequential counters), audits Google Maps actual
  opening hours, review velocity, Popular Times, and counter menu boards across store variants,
  then derives Net AOV and monthly order volume per variant. Enforces MG-02, HG-02b, and HUM-02.
---

# Stage 2: Forensic Demand & Pricing (`fnb-forensic-demand-pricing`)

Skill săn chứng từ bán hàng thật và giải mã sản lượng + giá bán thuần (Net Sales) theo từng biến thể mặt bằng.

* Hợp đồng đầu ra JSON (`v1.0.0`): [resources/stage2-demand-contract.json](./resources/stage2-demand-contract.json)
* Hard Gate Validator (`HG-02b`): [scripts/verify_stage2_demand.mjs](./scripts/verify_stage2_demand.mjs)

---

## 1. Quy Trình Thực Thi

1. **Xác định hạ tầng POS & Hóa đơn Điện tử (`[T1: Fact]`):** Tìm xem chuỗi dùng POS nào (`iPOS.vn / FABi`, `KiotViet`, `CukCuk`, `Sapo`, `Ocha`...) và phần mềm HĐĐT nào (`M-Invoice`, `MISA`, `VNPT`, `Viettel`...).
2. **Săn chứng từ bán hàng công khai (Browser + Web Search):**
   - **Hóa đơn GTGT khởi tạo từ máy tính tiền (`M`-series):** Tìm trên Scribd/cổng công khai theo tên pháp nhân hoặc MST (`"CÔNG TY ..." "031..."`). Đọc `Ký hiệu`, `Số hóa đơn`, `Ngày lập`, `Thuế suất VAT`, và dòng `Chiết khấu`. **Lưu ý chuẩn pháp lý (Thông tư 78/2021/TT-BTC):** Trong mã cơ quan thuế 23 ký tự `M1-YY-XXXXX-NNNNNNNNNNN`, 5 ký tự `XXXXX` là mã do cơ quan thuế cấp đảm bảo duy nhất theo cơ sở kinh doanh/MST, còn 11 chữ số cuối do **phần mềm bán hàng tự sinh** để chống trùng hóa đơn — **không** đảm bảo chỉ đếm đơn bán lẻ tại quán hoặc tách riêng từng thương hiệu/kênh (có thể lẫn hóa đơn B2B, CPG, hủy hoặc điều chỉnh). Nếu dùng dãy số này để ước lượng độ lớn hệ thống, bắt buộc gắn nhãn `[T3: Assumption]` (hoặc tối đa `[T2: Proxy]` nếu đã đối soát chéo nguồn độc lập) và nêu rõ giới hạn.
   - **Bill nhiệt tại quầy (Receipt Hack):** Tìm ảnh bill thật trên Google Maps reviews, Google Images, TikTok, Foody. Giải mã định dạng số thứ tự đơn trong ngày (ví dụ iPOS `DDxxxx`) kết hợp giờ in bill và giờ đóng cửa.
3. **Khảo sát Thực địa Số (Google Maps cho >= 2 biến thể mặt bằng trọng yếu):**
   - Đối chiếu **giờ mở cửa thực tế trên Google Maps** vs website (phát hiện điểm cắt ca tối/nghỉ Chủ Nhật).
   - Ghi nhận Rating, tổng review, tuổi quán (tính review/tháng), biểu đồ **Popular Times** (nếu có) và chụp/đọc bảng menu tại quầy.
4. **Menu & AOV thuần (Gross → Net Sales):**
   - Kiểm tra chuỗi đồng giá hay phân cấp giá theo mặt bằng, phát hiện đợt tăng giá menu YoY và chênh lệch giá trên App giao hàng (GrabFood/ShopeeFood/BeFood).
   - Tính **Net AOV** = `Gross Retail AOV / (1 + VAT%) × (1 - Discount%)`.
   - **Medium Gate `MG-02`:** Kiểm tra sự nhất quán giữa sản lượng bill, hóa đơn MTT, giờ mở cửa và tốc độ review; tuyệt đối không lấy AOV đơn VAT doanh nghiệp mua nhóm làm AOV bán lẻ.
5. **Xuất file & Kiểm định:**
   - Ghi `<project-dir>/01-demand-receipt-forensics.md` và `<project-dir>/contracts/stage2-demand.json`.
   - Chạy Hard Gate:
     ```sh
     node .agents/skills/fnb-forensic-demand-pricing/scripts/verify_stage2_demand.mjs \
       --project-dir "<project-dir>"
     ```
   - Dừng ở **Soft Gate `HUM-02`** trình bảng sản lượng & AOV cho user duyệt.

---

## 2. Agent Rules & DON'T

### DO
- Xác minh mọi trang web/ảnh bill đã duyệt bằng đối chiếu `BROWSER_HOST_FACTS`.
- Ghi rõ chữ số nào mờ hoặc bị cắt — không đoán mò bất kỳ ký tự nào trên bill.

### DON'T
- Không lấy AOV của hóa đơn VAT doanh nghiệp (5–10 ly) để nhân cho toàn bộ đơn bán lẻ.
- Không dùng link trang chủ, trang tìm kiếm (`?q=...`), hoặc trang danh mục cửa hàng làm chứng từ `T1` trong `verifiedReceipts` (chỉ gán `T1` cho URL chứng từ cụ thể; các link ngữ cảnh chung gán `T2`/`T3`).
