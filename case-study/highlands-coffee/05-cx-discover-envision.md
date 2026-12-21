# Highlands Coffee — Báo cáo Nghiên cứu Trải nghiệm Khách hàng tại Cửa hàng (`cx-discover-envision`)

> **Phương pháp:** Áp dụng quy trình 4 bước ngoài-vào-trong (*outside-in*) của skill `cx-discover-envision`, kết hợp **định luật hành vi CX** (*Peak-End Rule*, *Customer Effort Score — CES*, *David Maister Waiting Psychology*, *GOV.UK Clear Outcome*) và đối chiếu trực tiếp sang **mô hình doanh thu & Unit Economics** tại [01-monthly-financial-statements.md](./01-monthly-financial-statements.md) và [02-bottom-up-workings-and-assumptions.md](./02-bottom-up-workings-and-assumptions.md).
> **Ghi chú bằng chứng:** Mọi cơ chế sản phẩm/vận hành (`HighlandsĐI`, `TemĐI`, `VietQRPay`, thẻ rung, quy định hóa đơn, phản ánh khách hàng) dựa trên nguồn công khai (`[T1/T2]`). Các mốc điểm cảm xúc `1–5` là **đánh giá tổng hợp định tính** từ review thực tế, chưa phải khảo sát CSAT/NPS nội bộ của Highlands Coffee.

---

## Step 1: Phạm vi CX 3 Tầng, Chân dung Khách hàng & Đầu ra Ngoại lệ

### 1.1. Ba tầng Trải nghiệm Khách hàng liên thông (IxDF / NN/g)

| Tầng CX | Trải nghiệm thực tế tại Highlands Coffee | Cơ chế gắn với Doanh thu |
| :--- | :--- | :--- |
| **1. Tầng Tương tác (Interaction Level)** | Gửi xe → Xếp hàng → Gọi món/upsell size M–L & bánh mì que → Quét `VietQRPay` / mã `HighlandsĐI` (15–30s) → Nhận **thẻ rung đen** → Đăng nhập Wi-Fi marketing → Trả thẻ nhận nước tại quầy. | Giao dịch QR `15–30s` tăng công suất quầy giờ cao điểm; upsell tại quầy nâng giá trị hóa đơn vượt ngưỡng `50.000đ` ăn tem. |
| **2. Tầng Hành trình (Journey Level)** | **Đa kênh liền mạch (nhưng chưa tuyệt đối):** Nhận voucher trên app `HighlandsĐI` / Zalo / Ví điện tử → đặt mang đi hoặc gọi tại quán → ngồi làm việc/tụ tập → quét mã QR xuất hóa đơn điện tử `Bkav eHoadon` (VAT 8%) → tích `DRIPS` + `TemĐI`. | Di chuyển khách từ app giao hàng (tốn 20–25% hoa hồng sàn) sang app riêng `HighlandsĐI` và kéo khách vào khung thấp điểm (**Thứ Hai HighlandsĐI**, **x2 DRIPS Thứ Sáu**). |
| **3. Tầng Quan hệ (Relationship Level)** | Định vị *Mass-Premium "Quán quen quốc dân"* gần nhà/công ty (1.117 điểm bán) + 3 hạng thành viên 12 tháng (**Gold `<3tr` · Platinum `3–10tr` · Black `≥10tr`**) + đặc quyền **đơn hàng ưu tiên (Black)**. | Bảo vệ tần suất quay lại tự nhiên (**CLV**) thay vì đốt tiền giảm giá đại trà; biến khách mua lẻ thành tệp chi tiêu định kỳ `≥833k/tháng` để giữ hạng Black. |

### 1.2. Chân dung Khách hàng Trọng tâm & Đầu ra Ngoại lệ (`GOV.UK Clear Outcome Rule`)

| Persona | Mục tiêu chính (JTBD) | Tình huống ngoại lệ / Không đạt chuẩn (`edgeOutcome`) | Cách đóng mạch hiện tại & Cơ hội |
| :--- | :--- | :--- | :--- |
| **P1 — Dân văn phòng giờ sáng** *(24–38 tuổi)* | Mua nhanh ly cà phê quen (Phin 29k / PhinDi) hoặc combo bánh mì que trước giờ họp, thanh toán QR nhanh, không trễ giờ. | Hết bánh mì que nóng, hết đá xay, hoặc hàng chờ quầy >15 phút giờ cao điểm. | Thu ngân báo ngay trước khi thanh toán + gợi ý món thay thế cùng tầm giá hoặc chuyển đặt trước qua `HighlandsĐI` (*Black* được ưu tiên pha trước). |
| **P2 — Người làm việc / Học tập (Laptop)** *(20–35 tuổi)* | Ngồi 2–4 giờ trong máy lạnh, Wi-Fi ổn, có ổ cắm điện để làm việc, họp online hoặc học bài. | Hết bàn có ổ cắm, Wi-Fi rớt trên macOS, hoặc bị nhắc nhở khi ngồi lâu với 1 chai nước nhỏ (sự cố từng viral ở Cầu Giấy, HN). | Cần quy ước chỗ ngồi/lịch sự minh bạch trên biển bàn + gợi ý combo *"Ngồi làm việc lâu"* thay vì nhân viên nhắc nhở trực diện gây mất mặt. |
| **P3 — Nhóm bạn / Gia đình (TTTM, cuối tuần)** *(16–45 tuổi)* | Không gian thoáng mát, mát lạnh, view đẹp (VD: 28 Thanh Niên), gọi Trà Sen Vàng/Freeze/bánh ngọt và dễ đổi voucher. | Hết chỗ ngồi cho nhóm 4–6 người, nhà vệ sinh quá tải, hoặc mã khuyến mãi/E-voucher không áp dụng được cho món đã chọn. | Thu ngân giải thích điều kiện mã rõ trước khi chốt bill + gợi ý combo mua 2 tặng 1 hoặc nâng size M/L hợp lệ ngay tại quầy. |
| **P4 — Khách doanh nghiệp lấy hóa đơn VAT** *(25–45 tuổi)* | Mua 5–20 ly cho cuộc họp, cần hóa đơn GTGT 8% chính xác trong ngày không bị sai MST. | Quên lấy thông tin tại quầy, quét QR trễ hạn trong ngày, hoặc sai MST phải điều chỉnh hóa đơn (`Bkav eHoadon`). | Ghi rõ thời hạn tự điền QR ngay trên biên lai và cung cấp cổng tự sửa/CSKH `1900 1755` thay vì đẩy khách quay lại quán. |

---

## Step 2: Kiểm toán Ma sát Thực tế (`As-Is`), Bẫy Nỗ lực Cao & Điểm Chờ Đợi

Đối chiếu các **định luật hành vi CX** (David Maister, CEB Effortless Experience, NN/g) với phản ánh thực tế của khách hàng Highlands (`tinhte.vn`, `cafef.vn`, `baobihoadang.com`, `genk.vn`):

### 2.1. Bốn nhóm ma sát lớn nhất tại cửa hàng

| Nhóm ma sát | Biểu hiện thực tế tại Highlands Coffee | Định luật hành vi bị chạm | Tác động đến Doanh thu / Churn |
| :--- | :--- | :--- | :--- |
| **1. Chờ không có giải thích giờ cao điểm** | Đơn tại quầy + đơn **ShopeeFood/GrabFood** dồn chung một quầy bar; giờ cao điểm (11:30–13:30, 17:00–19:30, cuối tuần) chờ **10–20 phút** (thường 3–7 phút giờ vắng). Thẻ rung không hiện số thứ tự hay ETA. | *David Maister #3 (Unexplained Wait)* & *Nielsen >10s limit* — khách bất an *"món mình tới đâu rồi?"* | Bỏ ngang hàng chờ sáng (mất đơn P1), đánh giá 1 sao trên Google Maps/App giao hàng. |
| **2. Chỗ ngồi, ổ cắm & giới hạn ngầm** | Thiết kế mở tập trung ghế gỗ/bàn sát nhau; ổ cắm ít, chỉ bám tường; từng xảy ra phản ứng ngược trên MXH khi nhân viên nhắc khách ngồi quá 60 phút chỉ gọi chai nước suối. | *CEB High-Effort Disloyalty (96%)* & cảm giác bị đối xử phân biệt. | Sứt mẻ niềm tin tệp khách quen ngồi lâu (mất CLV & hiệu ứng truyền miệng). |
| **3. Ma sát "hạ tầng vệ sinh & phụ trợ"** | - **Wi-Fi marketing** bắt xem quảng cáo / rớt mạng / lỗi đăng nhập trên macOS.<br>- **Nhà vệ sinh (WC)** quá tải, nhanh bẩn giờ đông.<br>- **Gửi xe** thu phí / thái độ bảo vệ ở một số quán mặt phố chật.<br>- **Tiếng ồn + máy lạnh không đều** (nóng chỗ đông, lạnh sát miệng gió). | *Hygiene breakdown* — chi phí nỗ lực ẩn tích tụ trước khi khách kịp thưởng thức ly nước. | Giảm tỷ lệ gọi món lần 2 (*second order*) khi ngồi lâu, kéo khách làm việc sang Katinat/Starbucks/quán local. |
| **4. Rãnh nứt giữa các hệ thống (*Back-end Seams*)** | Khách phải đọc SĐT / quét mã tích điểm `HighlandsĐI`, quét riêng mã `VietQRPay` thanh toán, rồi lại quét riêng mã trên hóa đơn giấy để xuất **VAT `Bkav eHoadon`**. | *Hidden Organizational Seams* — khách biến thành *"keo dán"* nối 3 công cụ nội bộ tách rời. | Bỏ sót tích điểm/xuất hóa đơn, tăng tải câu hỏi cho thu ngân giờ cao điểm. |

---

## Step 3: Khóa Lời hứa Trải nghiệm (`To-Be`) & Phương pháp Thiết kế Tối ưu Doanh thu

### 3.1. Experience Promise (Bản chất Highlands đang theo đuổi & Hướng nâng cấp)
* **Headline (1 câu):** *"Gọi món và thanh toán dưới 60 giây, ngồi mát tại vị trí quen thuộc ở bất kỳ góc phố nào, và mỗi hóa đơn từ 50 nghìn đều tích lũy đặc quyền quay lại."*
* **3 trụ cột (Pillars):**
  1. **Tốc độ & Minh bạch thứ tự (Effortless Speed):** Chuẩn hóa `Dcorp R-Keeper` + `VietQRPay` (15–30s) + thẻ rung/ưu tiên đơn hạng `Black` giúp giải phóng hàng chờ quầy bar.
  2. **Đồng nhất "Quán quen quốc dân" (Reliable Comfort):** Không gian sáng ấm, điều hòa, bàn dài làm việc và menu quen vị (Phin – Trà – Freeze) ở toàn bộ 1.117 điểm bán.
  3. **Tích lũy có thiết kế (Habit-Loop Loyalty):** Kết hợp **tích tiền (`DRIPS`)** và **tích tần suất (`TemĐI`)** để vừa tăng giá trị giỏ hàng vừa kéo khách vào khung thấp điểm.
* **Anti-Patterns phải tránh:**
  * Không nhắc nhở/đuổi khách ngồi lâu theo kiểu cứng nhắc gây mất thể diện công khai.
  * Không bịt ổ cắm điện hàng loạt (bài học khủng hoảng truyền thông của đối thủ trong ngành).
  * Không để đơn online chặn cứng hàng chờ tại quầy mà khách không thấy thời gian dự kiến.

---

### 3.2. Phân tích SÂU: 7 Phương pháp CX Highlands đang dùng & Cách chúng KIẾM TIỀN

*(Đây là cầu nối trực tiếp từ thiết kế hành trình khách hàng sang P&L Stage 3)*

| # | Phương pháp CX Highlands triển khai | Vai trò trong `cx-discover-envision` | Cơ chế hành vi đằng sau | Tác động trực tiếp lên Doanh thu / Lợi nhuận |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Mỏ neo tâm lý `29.000đ` + Upsell bậc thang S → M → L** | `hygiene` (giảm ma sát chọn món) | Giữ `Phin Sữa Đá` size S dưới ngưỡng `<30k` để hạ rào cản bước vào quán; khi đã đứng trước quầy, bước nhảy +10k lên size M nghe rất nhỏ. | Kích hoạt **+34,5% doanh thu/ly** khi nâng size (`29k → 39k`) và đẩy khách sang `Trà Sen Vàng` (`45–65k`, COGS ~19,5%) / `Freeze` (`55–69k`). |
| **2** | **Ngưỡng `50.000đ` của `TemĐI` (9 tem = 1 ly size S)** | `positive-ending` / Habit loop | *Goal-Gradient Effect:* Khách nhìn thấy thẻ tem trống sẽ chủ động thêm món để đạt đủ mốc `50k` thay vì bỏ phí hóa đơn `29k–39k`. | **Cực kỳ sắc bén:** Ép khách gọi **size M + bánh mì que (`39k + 19k = 58k`)** hoặc **2 ly (`58k`)** hoặc **Trà/Freeze (`55k+`)**. Chi phí tặng 1 ly size S (~`5.500–9.300đ` COGS) trên `>=450.000đ` doanh thu chỉ tốn **`1,2%–2,1%`!** |
| **3** | **Hệ thống `HighlandsĐI` 3 hạng (Gold / Platinum / Black) + `x2 DRIPS` Thứ Sáu + `Thứ Hai HighlandsĐI`** | `positive-ending` & Relationship | *Loss Aversion & Sunk Cost:* Lên hạng `Black` (`≥10tr/năm`) được **đơn hàng ưu tiên pha trước**, quà sinh nhật nước + bánh và sự kiện độc quyền → ngại rời bỏ. | (a) Dịch chuyển đơn từ ShopeeFood/GrabFood (mất 20–25% hoa hồng) về app riêng; (b) Làm phẳng **công suất giờ/ngày thấp điểm** (Thứ Hai đầu tháng, Thứ Sáu). |
| **4** | **Thẻ rung tự phục vụ + `VietQRPay` (`15–30s`)** | `hygiene` (giảm ùn ứ & giảm nhân sự) | *David Maister #1 & #2:* Thanh toán nhanh, cầm thẻ rung đi tìm chỗ ngồi biến thời gian chờ đứng thành thời gian ngồi thoải mái. | Cắt khâu bưng bê bàn + xoay 65–70% ca part-time → nén **Loaded Labor xuống `16,5%`** (dư 5–7 điểm % so với phục vụ bàn để **trả tiền thuê góc ngã tư `18,7%`**). |
| **5** | **Không gian *"Third Place"* phân vùng (bàn dài + ghế sofa + ngoài trời ô đỏ + ánh sáng vàng)** | `signature-peak` (vị trí & sự thoải mái) | Đáp ứng đồng thời 3 mục đích khác nhau trong 1 mặt bằng (sáng nhanh, trưa–chiều làm việc, tối nhóm bạn) mà không đẩy tệp nào ra ngoài. | **Lấp đầy cả 3 khung giờ (07:00–22:30)** để chia đều định phí thuê `88,5 tr/tháng`, đồng thời kích hoạt **gọi món lần 2 (nước + bánh ngọt)** khi ngồi 2–4 giờ. |
| **6** | **Kiến trúc cửa hàng biểu tượng (*Flagship* 28 Thanh Niên) & Định dạng nhanh (*Drive-Thru / Kiosk PVOil*)** | `signature-peak` (cảm xúc / cảnh quan) | Flagship bán *cảnh quan Hồ Tây & tự hào bản địa*; Drive-Thru/Kiosk bán *tốc độ 3–5 phút không xuống xe*. | Flagship giảm chi phí marketing truyền miệng; Drive-Thru/Kiosk hạ CapEx & nhân sự (1–2 người/ca) giúp nhóm `V4` **hoàn vốn nhanh nhất (~21,7 tháng)**. |
| **7** | **Bán chéo không ma sát tại quầy (tủ bánh mì que nướng nóng `19k` + nước đóng chai/CPG)** | `hygiene` (impulsive attach) | *Visual Cue:* Tủ kính nóng ngay tầm mắt trong lúc chờ thanh toán QR, thời gian phục vụ `<2 phút`. | Tăng số món/đơn (attach rate) mà không làm chậm tốc độ hàng chờ buổi sáng; đẩy doanh thu giỏ hàng vượt mốc `50k`. |

*(Ghi chú minh bạch: Tỷ lệ chuyển đổi thực tế của `TemĐI`, tỷ trọng đơn qua app `HighlandsĐI` và tỷ lệ khách ngồi lâu gọi thêm món lần 2 không được công bố — cần đo thực địa ở bước `cx-recover-measure` hoặc khảo sát tại quán).*

---

## Step 4: Discovery Handoff (`experiencePromise` + Bản đồ Hành trình 8 Chặng)

Dữ liệu bàn giao chuẩn cho bước `service-blueprint-brainstorm` và `cx-recover-measure`:

### 4.1. Discovery Contract (`experiencePromise` & `targetPersonas`)

```json
{
  "brand": "Highlands Coffee (In-Store Retail)",
  "experiencePromise": {
    "headline": "Gọi món và thanh toán dưới 60 giây tại vị trí quen thuộc ở mọi góc phố, ngồi thoải mái với vị đồ uống đồng nhất, và mỗi hóa đơn từ 50.000đ đều tích lũy đặc quyền quay lại.",
    "pillars": [
      "Tốc độ & Minh bạch thứ tự (VietQRPay 15-30s, thẻ rung, đơn ưu tiên hạng Black)",
      "Không gian Third Place quen thuộc & đồng nhất (Phin - Trà - Freeze, ánh sáng ấm, phân vùng bàn dài/nhóm)",
      "Hệ sinh thái tích lũy hai lớp (DRIPS + TemĐI) kéo tần suất và chuyển đơn về kênh riêng"
    ],
    "antiPatternsToAvoid": [
      "Nhắc nhở hoặc đuổi khách ngồi lâu theo cách cứng nhắc, thiếu tinh tế trước mặt người khác",
      "Bịt ổ cắm điện hàng loạt làm tổn thương tệp khách làm việc/học tập",
      "Để đơn app giao hàng chặn kín hàng chờ quầy bar mà không báo thời gian dự kiến (ETA)"
    ]
  },
  "targetPersonas": [
    {
      "name": "P1 - Dân văn phòng sáng",
      "jtbd": "Mua nhanh ly cà phê quen/combo sáng, không trễ giờ làm",
      "edgeOutcome": "Báo trước khi món hết hoặc khi quầy chờ >10 phút; gợi ý đổi món tương đương hoặc đặt trước qua HighlandsĐI"
    },
    {
      "name": "P2 - Người làm việc / Học tập (Laptop)",
      "jtbd": "Ngồi 2-4 giờ có máy lạnh, Wi-Fi ổn và ổ cắm điện",
      "edgeOutcome": "Hiển thị rõ khu vực ổ cắm/Wi-Fi; dùng combo giờ làm việc thay vì nhắc rời bàn gây phản cảm"
    },
    {
      "name": "P3 - Nhóm bạn / Gia đình cuối tuần",
      "jtbd": "Gặp gỡ thoải mái, thưởng thức Trà Sen/Freeze và áp voucher dễ dàng",
      "edgeOutcome": "Giải thích rõ điều kiện voucher trước khi chốt đơn; gợi ý lựa chọn thay thế hợp lệ và chỗ ngồi ghép"
    },
    {
      "name": "P4 - Khách doanh nghiệp lấy hóa đơn VAT",
      "jtbd": "Nhận hóa đơn GTGT 8% chính xác cho đơn họp/nhóm",
      "edgeOutcome": "Ghi rõ hạn tự nhập QR trên biên lai + kênh điều chỉnh tập trung qua Bkav eHoadon/1900 1755"
    }
  ]
}
```

### 4.2. Bản đồ Ý định Từng Chặng (`Stage Intent & Emotion Curve` — Thang `1–5`)

| Mã | Chặng hành trình | `cxRole` | Cảm xúc As-Is (`1–5`) | Cảm xúc To-Be (`1–5`) | Kỳ vọng thời gian chờ & Ghi chú Peak-End |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`S1`** | Tìm quán, gửi xe & bước vào | `hygiene` | `3,0` *(trừ điểm ở quán chật/thu phí gửi xe)* | **`3,8`** | `< 60s` gửi xe, bảng giá/thông báo phí xe minh bạch; vào ngay vùng máy lạnh dễ chịu. |
| **`S2`** | Xem menu & quyết định món | `hygiene` | `3,8` | **`4,2`** | `< 45s` đọc bảng menu 3 nhóm (Phin 29k / Trà / Freeze) + combo bánh mì que rõ ràng. |
| **`S3`** | Xếp hàng, gọi món & upsell | `hygiene` | `3,1` *(dễ nản nếu hàng chờ dài/mã lỗi)* | **`4,0`** | `< 60s` chốt đơn; hỏi nâng size M/L và quét app tự nhiên, không ép buộc. |
| **`S4`** | Thanh toán `VietQRPay` & tích điểm | `hygiene` | `3,5` *(tách bước quét QR thanh toán & app)* | **`4,3`** | `15–30s`; gộp gọn tích điểm `DRIPS`/`TemĐI` + thanh toán + nút gợi ý VAT trên cùng màn hình/mã QR. |
| **`S5`** | Nhận thẻ rung, tìm chỗ & chờ đồ | `hygiene` | `2,6` *(Trough: chờ 10–20p không rõ ETA, hết ổ cắm)* | **`3,9`** | Giờ vắng `3–7p`, cao điểm `≤ 10p`; **cần hiển thị vị trí/ETA** khi đơn app dồn ứ để xóa bất an chờ đợi. |
| **`S6`** | Nhận ly nước & khoảnh khắc thưởng thức | **`signature-peak`** | `4,2` | **`4,7`** | *Peak #1:* Ly đồ uống đúng chuẩn vị (Phin/Trà Sen/Freeze), đá đầy, nhiệt độ chuẩn, không gian view đẹp / máy lạnh dịu. |
| **`S7`** | Ngồi làm việc / Tụ tập & gọi thêm món | **`signature-peak`** | `3,0` *(Trough: Wi-Fi lag, ồn, WC bẩn, ngại ngồi lâu)* | **`4,5`** | *Peak #2:* Wi-Fi 1 chạm không quảng cáo dài, WC sạch định kỳ, ánh sáng vàng vừa mắt, kích thích gọi thêm bánh/nước lần 2. |
| **`S8`** | Rời quán, VAT & giữ nhịp quay lại | **`positive-ending`** | `3,3` *(kết thúc lạnh, tự nhớ quét VAT)* | **`4,4`** | *Positive Ending:* Nhắc nhẹ tiến độ `TemĐI` (VD: *"Còn 2 tem nữa tặng ly Phin!"*), hóa đơn VAT gửi email tự động, lời chào ấm. |

---

## Checklist Hoàn thành (`cx-discover-envision`)
- [x] Bao phủ đủ **3 tầng CX** (*Interaction · Journey · Relationship*).
- [x] Có **Experience Promise** cụ thể, đo được theo effort & wait states.
- [x] Đúng kỷ luật **Peak-End + CES**: 5 chặng `hygiene`, đúng **2 `signature-peak`** (`S6`, `S7`), và **1 `positive-ending`** (`S8`).
- [x] Đủ đường dẫn **ngoại lệ / không đủ điều kiện** (`edgeOutcome`) cho cả 4 personas.
- [x] Không bịa số liệu CSAT/NPS/chi phí nội bộ — mọi số đều khớp đúng `[T1/T2]` và tài liệu Stage 1–3 trong repo.
