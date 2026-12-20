# 02. Sổ Tay Tính Toán Bottom-Up & Các Đòn Bẩy Ẩn — Every Half mPlaza (`Unit 10C`)

Tài liệu thuyết minh công thức đứng sau [01-monthly-financial-statements.md](./01-monthly-financial-statements.md) theo đúng khung **3 bước tính ngược** ở mức **Cơ sở**.

---

## Bước 1 — Quan sát hiện trường & 7 ảnh thật

- **Sức chứa & diện tích:** `~24` chỗ ngồi, quầy đảo mở, kệ bán lẻ bên trái, phòng kho phụ `STAFF ONLY` phía sau. Ước từ bố cục ngang `~5,0–5,8 m` × sâu `~11–14 m` → **`70 m²`**.
- **Nhịp ca & nhân sự:** Giờ mở dùng trong mô hình là **`07:00 – 18:00`** (`~12h` vận hành gồm mở/đóng, `30` ngày/tháng). Đếm đồng phục từ 7 ảnh cho thấy lúc đông/giao ca có **`5–6` người**, giờ thường **`1–3` người** → định biên Cơ sở `1 SM + 1 Sup + 2 FT + 400h PT = 1.232 giờ/tháng` (`41,1 giờ/ngày`).
- **Danh mục thiết bị thực tế:** `1 × La Marzocco 2G`, `2 × Anfim Milano`, `1 ×` máy xay single-dose nằm ngang, hệ `4` vòi Cold Brew/Nitro kèm `4` màn hình số, tủ kính trưng bày bánh `1,2 m`, boiler `95°C`, `2` ấm cổ ngỗng, bồn rửa âm quầy, máy làm đá công nghiệp, POS + máy quẹt/QR, camera gắn trần.

## Bước 2 — Tra đơn giá thị trường & tách rõ định phí / biến phí

- **Công thức giá thuần:** `Net = Gross ÷ 1,08 × (1 − 4%)` → giá TB gia quyền `66.650đ` Gross = `59.244đ` Net/món; với `~1,62–1,65 món/bill` ra **`Net AOV = 96.000đ/bill`**.
- **Tách VAT thuê mặt bằng:** Vì CTCP Every Half Bean kê khai VAT khấu trừ, tiền thuê trên P&L là **`110,24 tr/tháng`** (`70 × (55 + 7) USD × 25.400`, chưa VAT), còn dòng tiền trả theo quý là **`121,26 tr/tháng`** (gồm VAT `10%`).
- **Định phí cả khấu hao (`226,17 tr/tháng`):** `Rent 110,24 + Labor 66,92 + Fixed OpEx 19,25 + D&A 29,80` (`= 226,2 tr`).
- **Tổng biến phí (`34,22%` Net Sales):** `COGS thực tế 28,66%` (`24,72%` lý thuyết + `3,94%` hao hụt) + `Biến phí OpEx 5,56%` (`4,80%` phí ứng dụng giao hàng + `0,50%` quẹt thẻ/QR + `0,26%` `M-Invoice`).
- **Biên đóng góp (`Contribution Margin`):** `100% − 34,22% =` **`65,78%`**.

## Bước 3 — Công thức tính ngược điểm hòa vốn

- **Hòa vốn tiền mặt (`EBITDA = 0`):** `196,37 tr ÷ 0,6578 =` **`298,5 tr Net/tháng`** (`~104 bill/ngày` mở `30` ngày).
- **Hòa vốn đầy đủ (`EBIT = 0`):** `226,17 tr ÷ 0,6578 =` **`343,8 tr Net/tháng`** (**`~119 bill/ngày`** mở `30` ngày, hoặc **`~138 bill/ngày`** nếu nghỉ CN `26` ngày).
- **Mục tiêu `15%` Store EBIT (mốc DSG):** `226,17 tr ÷ (0,6578 − 0,15) =` **`445,4 tr Net/tháng`** (**`~155 bill/ngày`** mở `30` ngày; Payback `14,7 tháng`).

## 3 Đòn bẩy vận hành ẩn (`MG-04`)

1. **Nghịch lý Oat Milk miễn phí:** Đổi từ sữa tươi `Meiji` (`~9.700đ/180ml`) sang `Oatside Barista` (`~6.200đ/180ml`) giúp **tiết kiệm `~3.500đ/ly` COGS** (`Latte` giảm từ `27,6%` xuống `22,0%`; `Matcha latte` giảm từ `25,6%` xuống `20,7%`).
2. **Đóng cửa `18:00` né giờ cao điểm điện EVN:** Biểu giá EVN kinh doanh hạ áp áp dụng từ `01/11/2026` tính giờ cao điểm `17:30–22:30` (`5.313đ/kWh`, cao hơn `72%` so với giờ bình thường `3.089đ/kWh`). Nhờ đóng cửa lúc `18:00`, quán né gần hết khung đắt nhất này (`~3.177đ/kWh` bình quân ban ngày).
3. **Sức ép của phí ứng dụng giao hàng lên biên hòa vốn:** Ở mức hòa vốn `343,8 tr` (`80%` quầy / `20%` ứng dụng), riêng kênh ứng dụng giao hàng chịu `16,5 tr/tháng` hoa hồng (`24%`), kéo lợi nhuận kênh giao hàng xuống **`-13,22 tr`** sau phân bổ định phí — nghĩa là kênh tại quầy (`+13,22 tr`) đang gánh bù cho kênh giao hàng.
