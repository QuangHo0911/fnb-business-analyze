# Soft Gate (Human) & Medium Gate (Agent) Checklist — F&B Case Study Suite

## 1. Human Soft Gates (`HUM-01` → `HUM-06`)

Mỗi khi kết thúc một chặng (sau khi đã PASS Medium Gate và Hard Gate của chặng đó), Agent dừng lại và trình bày ngắn gọn trong <= 1 màn hình:
- **Tóm tắt phát hiện mới nhất** (3–5 ý sắc nét).
- **Danh sách link `file://` tới sản phẩm của chặng** (Markdown, CSV, ảnh, HTML preview).
- **Rủi ro / Giả định lớn nhất cần user xác nhận** trước khi khóa sang chặng sau.

| Gate | Chặng | Câu hỏi chốt với User |
| :--- | :--- | :--- |
| `HUM-01` | Stage 1 (`fnb-business-intelligence`) | Luận điểm cốt lõi và danh sách Variants mặt bằng đã đúng bản chất thương hiệu chưa? |
| `HUM-02` | Stage 2 (`fnb-forensic-demand-pricing`) | Bộ chứng từ hóa đơn/menu và khung Sản lượng + AOV từng variant đã đủ tin cậy để lên BCTC chưa? |
| `HUM-03` | Stage 3 (`fnb-bottom-up-financial-model`) | P&L 3 bảng, Store EBIT, giả định `[T3]` và Source Register đã chặt chẽ chưa? |
| `HUM-04` | Stage 4 (`fnb-brand-visual-dna-art`) | Brand Visual DNA và 3 tranh màu nước (so với nhận diện thật của thương hiệu) đã ưng mắt chưa? |
| `HUM-05` | Stage 5 (`fnb-visual-essay-copy-structure`) | Mạch kể chuyện 4 Hồi — 10 Steps và giọng văn LinkedIn/đại chúng đã cuốn và tự nhiên chưa? |
| `HUM-06` | Stage 6 (`fnb-visual-essay-web-qa`) | Giao diện thật trên Desktop (`1440px`) và Mobile (`390px`) đã sẵn sàng deploy GitHub Pages chưa? |

---

## 2. Agent Medium Gates (`MG-01` → `MG-10`)

- **`MG-01` (Stage 1 — Multi-Source Reconciliation):** Đối chiếu >= 2 nguồn độc lập cho các mốc quy mô/vốn/vùng nguyên liệu; ghi mọi sai khác vào *Corrections Log*.
- **`MG-02` (Stage 2 — Receipt-to-Ops Sanity Check):** Sản lượng bill khớp giờ mở cửa Google Maps, Popular Times, tốc độ review; tách sạch AOV đơn lẻ khỏi hóa đơn VAT mua nhóm.
- **`MG-03` (Stage 3 — Benchmark Triangulation):** Biên lãi gộp, Store EBIT, CapEx khớp hoặc giải trình rõ độ lệch so với công bố quỹ/đối thủ niêm yết (Starbucks 10-K, Golden Gate...).
- **`MG-04` (Stage 3 — Non-Obvious Levers):** Phát hiện ít nhất 2 đòn bẩy kinh tế ẩn hoặc ngược trực giác (giá sỉ nguyên liệu thay thế, cắt ca tối, tồn kho mùa vụ...).
- **`MG-05` (Stage 3 — Sensitivity & Breakeven):** Xác định rõ mốc doanh thu/quán hòa vốn EBIT và mốc số quán kích hoạt đòn bẩy quy mô.
- **`MG-06` (Stage 4 — Deployed vs. Concept Separation):** Loại bỏ concept sinh viên/Behance chưa triển khai; chỉ bám nhận diện thật trên website & ảnh thực tế tại quán.
- **`MG-07` (Stage 4 — Artwork Pixel Audit via `read_file`):** Soi mắt 100% ảnh AI tạo ra: không chữ méo/logo giả, đúng đồng phục/ly/bao bì/màu nhấn trong `brand-visual-dna.md`, mép màu nước tan mềm vào `#F9F9F9`.
- **`MG-08` (Stage 5 — Pudding Rhythm & Plain Vietnamese):** Mỗi step 10–118 từ; tiêu đề mang luận điểm; heading là câu đầy đủ; thuật ngữ giải thích ngay tại chỗ; rào đón đặt cạnh số liệu; rà lại cảnh báo `PLAIN001` cho câu quá dài.
- **`MG-09` (Stage 5 — Print Test):** Đọc mạch bài bỏ qua mọi thao tác click/slider — luận điểm và bằng chứng vẫn trọn vẹn 100%.
- **`MG-10` (Stage 6 — Rendered Screenshot Audit via `read_file`):** Soi mắt ảnh chụp Playwright trên `1440×900` và `390×844` ở >= 4 hồi: không cắt dấu tiếng Việt, không rớt dòng masthead/bảng nhỏ, màu nước hòa mượt nền `#f9f9f9`.
