# Analytic Rubric chấm cấu trúc Business Case Study Essay (v1.1)

> **Cơ sở thiết kế:** Kết hợp knowledge pack `rubric-matrix-grading` *(analytic 6×4, thang chẵn chống dồn điểm ô giữa, mô tả hành vi quan sát được theo SOLO Taxonomy)* và [knowledge/business-case-study-writing/](../../knowledge/business-case-study-writing/) *(stack 4 tầng + quy tắc chưng cất TL;DR sau cùng từ toàn thân bài + tách Main Narrative khỏi Appendix + `Given-New` tương thích thẻ ngắn web/mobile)*.
>
> **Thay đổi hiệu chuẩn từ v1.0 → v1.1:**
> 1. **Cổng phân loại tài liệu (Step 0):** tách hẳn *Narrative / Visual Essay* khỏi *Working Dossier*.
> 2. **Luật chống phạt kép giữa `C2` và `C6`:** `C6` chỉ chấm độ trung thực và độ phủ của `TL;DR` **so với chính thân bài hiện có**.
> 3. **Luật định lượng ranh giới `Mức 2` vs `Mức 3` ở `C4` (*Toulmin*):** phân biệt *luận điểm trụ chính* với *mục bổ trợ*.
> 4. **Luật `C5` tương thích thẻ ngắn kiểu *The Pudding*:** chấp nhận 1 câu chuyển ngắn đầu `Act` hoặc đầu `Step`, không ép kéo dài đoạn văn trên mobile.
>
> **Ngoài phạm vi rubric này:** độ chính xác kế toán *(Stage 3)*, văn phong tiếng Việt / `validate_copy.py` *(Stage 5)*, giao diện web & biểu đồ *(Stage 6)*.

---

## Step 0. Cổng phân loại tài liệu trước khi chấm

| Loại tài liệu | Đặc trưng & mục tiêu | Bộ chấm áp dụng |
| :--- | :--- | :--- |
| **A. Narrative / Visual Essay** *(vd: `Highlands Coffee`, `Every Half`)* | Có mạch đọc đầu → cuối nhằm thuyết phục/giải mã 1 luận điểm cho độc giả đại chúng hoặc LinkedIn. | **Analytic Rubric 6×4** (Mục 1 bên dưới). |
| **B. Working Dossier / Hồ sơ thẩm định** *(vd: `Every Half mPlaza`)* | Hồ sơ tra cứu dự toán, P&L, bảng vật tư và nguồn chứng từ phục vụ kiểm tra/ra quyết định nội bộ. | **Dossier Checklist 6 mục** (Mục 2 bên dưới) — *không* chấm `C3` *(ABT)* và `C5` *(Given-New)*. |

---

## 1. Analytic Rubric cho Narrative / Visual Essay (6 tiêu chí × 4 mức)

**Thang điểm:** `1 = Rời rạc` · `2 = Đang định hình` · `3 = Đạt chuẩn xuất bản` · `4 = Sắc bén`
**Ngưỡng xuất bản:** Điểm trung bình có trọng số **>= `3,00 / 4,00`** **và** không có `C1` hoặc `C2` ở Mức `1`.

| Tiêu chí & Trọng số | Mức 1 (Rời rạc) | Mức 2 (Đang định hình) | Mức 3 (Đạt chuẩn) | Mức 4 (Sắc bén) |
| :--- | :--- | :--- | :--- | :--- |
| **C1. Luận điểm trung tâm & *Answer-First*** (`20%`)<br>*Phép thử:* Che thân bài, chỉ đọc `H1 + Deck` | Không nêu kết luận trung tâm; chỉ nêu tên đề tài, bối cảnh rộng hoặc câu hỏi mở chưa có câu trả lời ở đầu bài. | Có nêu kết luận nhưng còn mờ, tách thành nhiều ý ngang hàng hoặc giấu tới giữa/cuối bài mới xuất hiện. | `H1 + Deck` chốt rõ **1 luận điểm trung tâm duy nhất** (*answer-first*) có thể viết lại thành 1 câu đầy đủ. | Chốt 1 câu *Big Idea* sắc nét gồm cả **góc nhìn riêng** lẫn **hệ quả / vì sao người đọc phải quan tâm** (*stakes*), giữ nhất quán đến cuối bài. |
| **C2. Xương sống *Action Titles*, *MECE* & Phạm vi** (`25%`)<br>*Phép thử:* **Titles-Only Test** + ẩn thử từng mục | Đa số tiêu đề `H2/H3` là nhãn mục lục (*topic titles*); đọc riêng tiêu đề không nắm được mạch bài; phụ lục thô đổ lẫn vào thân bài. | Tiêu đề viết thành câu khẳng định nhưng còn **chồng chéo**, gộp 2 luận điểm bằng *"và"*, lệch/mất nhãn số cấu trúc đã hứa ở `H1`, hoặc còn mục vệ tinh dài không phục vụ trực tiếp câu hỏi gốc. | Toàn bộ tiêu đề là *Action Titles* hoàn chỉnh; đọc riêng chuỗi tiêu đề kể trọn câu chuyện đúng khung đã hứa, đồng bộ 1–1 giữa script và bản web (`HTML`), không trùng lặp và không dư mục. | Đọc riêng chuỗi tiêu đề đạt chuẩn *memo* độc lập, phân tách rõ **Thân bài** *(chỉ giữ biến số quyết định)* với **Phụ lục/liên kết ngoài**, không còn dư bất kỳ mục nào. |
| **C3. Lực kéo tự sự *ABT* & Điểm kết** (`15%`)<br>*Phép thử:* Nén mỗi hồi thành 1 câu `... nhưng ... vì vậy ...` | Bài là chuỗi liệt kê dữ kiện phẳng (`AAA`) từ đầu đến cuối; không có mâu thuẫn dẫn chuyện hay điểm kết rõ ràng. | Có mâu thuẫn cục bộ ở vài đoạn đầu, nhưng nửa sau trượt về liệt kê `AAA` hoặc kết thúc bằng danh sách rời rạc không quay lại trả lời câu hỏi đầu bài. | Mạch chính toàn bài (và từng hồi lớn) đi đủ 3 nhịp *Bối cảnh (`And`)* → *Nghịch lý thật (`But`)* → *Hệ quả (`Therefore`)*, kết bài chốt lại ý nghĩa tổng. | Nhịp tương phản (*Sparkline*) phân bổ đều giúp duy trì lực kéo tự nhiên bằng nghịch lý kinh tế thật (không giật gân), mở–đóng bài khép vòng trọn vẹn. |
| **C4. Cầu nối lập luận *Toulmin*** (`15%`)<br>*Luật ranh giới v1.1:* Tách **trụ chính** vs **mục bổ trợ** | Đa số luận điểm đặt số liệu cạnh kết luận mà **không có** `Warrant`, không ghi giới hạn giả định (`Qualifier`) hay phản biện (`Rebuttal`). | **Ít nhất 1 luận điểm trụ chính** nhảy từ bảng số/bối cảnh sang kết luận mà thiếu `Warrant`/`Grounds`, hoặc nhồi quá nhiều số rời rạc khiến người đọc không rõ cơ chế nhân quả. | **Mọi luận điểm trụ chính** đủ chuỗi `Grounds → Warrant → Claim`, giả định có `Qualifier` cạnh số liệu và có ít nhất 1 `Rebuttal`/rủi ro thực tế *(mục bổ trợ có thể thiếu số định lượng nếu đã gắn rào đón rõ)*. | Mọi mục (cả trụ chính lẫn bổ trợ) nối kín `Backing`, `Qualifier` và `Rebuttal` ngay tại điểm dễ bị hoài nghi nhất, chỉ rõ **điều kiện nào làm kết luận không còn đúng**. |
| **C5. Chuyển đoạn *Given-New* & Mạch lạc đoạn** (`15%`)<br>*Luật mobile v1.1:* Cho phép cầu nối **1 câu ngắn** đầu `Act`/`Step` | Phần lớn `Act`/`Step` khởi động lạnh (*cold start*), nhảy sang chủ đề mới không bám ý trước; hoặc nối từ cơ học nhưng trôi chủ đề. | Một số `Act` đầu có cầu nối rõ, nhưng nhiều ranh `Step`/mục chuyển gấp hoặc gãy nhịp (đặc biệt tại chỗ ghép mục mở rộng). | Phần lớn câu mở đầu `Act`/`Step` *(chỉ cần 1 câu ngắn với card mobile)* bám lại biến số cũ (*Given*) rồi trao biến số mới (*New*); mỗi đoạn/thẻ giữ trọn 1 chủ đề. | Mọi chuyển mục hoạt động **hai chiều** *(gói gọn ý vừa xong + mở câu hỏi cho ý kế tiếp)* bằng `Given-New` gọn sắc, giữ nhịp đọc ngắn trên mobile mà không dùng từ nối sáo rỗng. |
| **C6. Đồng bộ *TL;DR* với toàn bài** (`10%`)<br>*Luật chống phạt kép v1.1:* Chỉ chấm **so với chính thân bài hiện có** *(không phạt lại lỗi phình phạm vi đã trừ ở `C2`)* | Thiếu `TL;DR`, hoặc `TL;DR` viết như đoạn nhá hàng tách rời, hứa điều thân bài không chứng minh / sai lệch số liệu với thân bài. | `TL;DR` khớp phần đầu nhưng **bỏ sót mảng kết luận lớn, điều kiện biên hoặc rủi ro quan trọng nằm ngay ở cuối thân bài hiện có**. | `TL;DR` phản ánh trung thực, cân đối phần lớn các trụ chính và hồi đang có trong thân bài *(cô đọng ~5–10% độ dài)*, có nêu điều kiện biên chính dù còn lược bớt 1 chi tiết phụ. | `TL;DR` đứng độc lập như bản thu nhỏ hoàn chỉnh của thân bài: khớp 1–1 với *Reverse Storyboard* / chuỗi *Action Titles*, nêu đủ *kết luận + các trụ + rủi ro/giới hạn* không thừa hay thiếu mắt xích. |

---

## 2. Checklist Mini cho Working Dossier / Hồ sơ thẩm định (v1.1)

*Áp dụng cho tài liệu dạng tra cứu số liệu/dự toán như [mplaza-unit10c-pnl-breakeven.md](../every-half/mPlaza/mplaza-unit10c-pnl-breakeven.md). Mỗi mục chấm `Pass` / `Partial` / `Fail` (ngưỡng sẵn sàng chia sẻ: không còn mục `Fail`, tối đa `1` mục `Partial`).*

| # | Hạng mục kiểm tra | Tiêu chuẩn `Pass` |
| :---: | :--- | :--- |
| **D1** | **Executive Summary trực diện** | Mở đầu có câu *Phát hiện cốt lõi* + bảng so sánh kịch bản/đối chuẩn nắm được ngay chênh lệch lớn nhất. |
| **D2** | **Chốt hành động / câu hỏi quyết định ngay đầu hồ sơ** | Ngay dưới Executive Summary có 1 dòng nêu rõ *quyết định cần làm hoặc biến số `[T3]` cần xác minh trước tiên*. |
| **D3** | **Tách Thân bài vs. Phụ lục (*Appendix*)** | Các bảng nguyên vật liệu/CapEx/OpEx/menu thô `> 15` dòng được đẩy xuống Phụ lục hoặc CSV liên kết ngoài; thân bài chỉ giữ bảng tổng hợp biến quyết định trước điểm hòa vốn. |
| **D4** | **Minh bạch bằng chứng & mâu thuẫn dữ liệu** | Mọi con số trọng yếu gắn nhãn `[T1/T2/T3]`; mâu thuẫn giữa các nguồn công khai được ghi rõ cách xử lý tạm và cách kiểm chứng. |
| **D5** | **Đối chất rủi ro (*Rebuttal*) với chỉ tiêu mục tiêu** | Các rủi ro định tính/cạnh tranh (vị trí, đối thủ, chia khách nội bộ) được đặt cạnh và đối chiếu trực tiếp với ngưỡng hòa vốn/mục tiêu. |
| **D6** | **Khả năng tra cứu nhanh & takeaway bảng** | Tiêu đề dễ định vị khi tra số, **và** mỗi bảng/phần chính có 1 dòng *takeaway* rút gọn con số quyết định ngay dưới hoặc trên bảng. |

---

## 3. Baseline Hiệu Chuẩn (*Exemplars*, chụp ngày `2026-12-21`)

### A. Narrative / Visual Essay *(chấm bằng Analytic Rubric 6×4)*

| Tiêu chí (Trọng số) | Highlands Coffee | Every Half (chuỗi) | Ghi chú hiệu chuẩn v1.1 |
| :--- | :---: | :---: | :--- |
| **C1. Macro-Thesis & Answer-First** (`20%`) | **3** (`0,60`) | **2** (`0,40`) | `Highlands` nêu rõ 4 bánh răng + số cứng ngay H1/Deck; `Every Half` mở H1 bằng câu hỏi `"Vì sao...?"`. |
| **C2. Action Titles, MECE & Phạm vi** (`25%`) | **2** (`0,50`) | **2** (`0,50`) | `Highlands` lệch nhãn 4 đòn bẩy giữa `act-sunburst` và `act-stores` + bỏ nhãn số trên HTML; `Every Half` lặp *tự rang* + `act-cx` dài `6.323` ký tự. |
| **C3. Lực kéo tự sự ABT & Điểm kết** (`15%`) | **2** (`0,30`) | **2** (`0,30`) | Cả 2 trượt về liệt kê `AAA` ở nửa sau. |
| **C4. Cầu nối lập luận Toulmin** (`15%`) | **2** (`0,30`) | **3** (`0,45`) | Áp luật ranh giới v1.1: `Highlands` hụt `Warrant` ở trụ `Step 6 → Step 7`; `Every Half` trụ tài chính sắc, chỉ mục bổ trợ `act-cx` thiếu số định lượng. |
| **C5. Chuyển đoạn Given-New** (`15%`) | **2** (`0,30`) | **2** (`0,30`) | Nhiều `Step`/mục khởi động lạnh. |
| **C6. Đồng bộ TL;DR với toàn bài** (`10%`) | **2** (`0,20`) | **3** (`0,30`) | Áp luật chống phạt kép: `Highlands` bỏ sót khấu hao, Starbucks và 3 rủi ro IPO trong chính thân bài (`2`); `Every Half` phản ánh đủ 5 trụ đang có trong thân bài (`3`). |
| **Tổng có trọng số** | **`2,20 / 4,00`** | **`2,25 / 4,00`** | Cả 2 chưa đạt `>= 3,00 / 4,00`. |

*Nguồn tham chiếu exemplar:* [Highlands 04-essay-script.md](../highlands-coffee/04-essay-script.md), [Highlands index.html](../highlands-coffee/index.html), [Every Half index.html](../every-half/index.html).

### B. Working Dossier *(chấm bằng Dossier Checklist 6 mục)*

**Every Half mPlaza** — [mplaza-unit10c-pnl-breakeven.md](../every-half/mPlaza/mplaza-unit10c-pnl-breakeven.md): **`3 Pass · 2 Partial · 1 Fail`** *(chưa sẵn sàng chia sẻ độc lập do `D3 = Fail`)*.

| # | Hạng mục | Kết quả | Bằng chứng ngắn |
| :---: | :--- | :---: | :--- |
| **D1** | Executive Summary trực diện | **Pass** | Bảng so Baseline V1 vs 3 kịch bản + *Phát hiện cốt lõi* (dòng 9–30). |
| **D2** | Chốt hành động / biến cần xác minh ngay đầu | **Partial** | Đã có checklist 3 việc (`Phần 9.2`), chưa kéo 1 dòng chốt lên đầu. |
| **D3** | Tách Thân bài vs. Phụ lục | **Fail** | Đổ `43` dòng CapEx, `30` món menu và `19` dòng OpEx giữa `Phần 3–7` trước hòa vốn `Phần 8`. |
| **D4** | Minh bạch bằng chứng & mâu thuẫn | **Pass** | Gắn `[T1/T2/T3]` từng dòng và ghi rõ mâu thuẫn giờ mở `18:00` vs `21:30` (dòng 51–54). |
| **D5** | Đối chất rủi ro (*Rebuttal*) với mục tiêu | **Partial** | Cảnh báo Saigon Tower `150–200 m` + 3 đối thủ (`Phần 1.4`) chưa đối chất với `155 bill/ngày` (`Phần 8`). |
| **D6** | Tra cứu nhanh & takeaway bảng | **Partial** | Mục lục `PHẦN 1..9` dễ tra cứu số, nhiều bảng lớn chưa có 1 dòng *takeaway*. |
