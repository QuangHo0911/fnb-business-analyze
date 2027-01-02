# SPEC — Bài phân tích Zen Tea Biên Hòa & xuất bản GitHub Pages

> **Trạng thái:** Bản `v2.0` đã áp dụng kết quả 3 checker độc lập & các chốt duyệt ngày `02/01/2027` (chờ xác nhận cuối trước khi code)  
> **Đường dẫn dự kiến:** `https://quangho0911.github.io/fnb-business-analyze/case-study/zen-tea/`  
> **Thư mục mã nguồn:** `case-study/zen-tea/`  
> **Nguồn dữ liệu nội bộ (không đưa ra giao diện đọc):** `2.831` Google Maps reviews (`31/12/2026`, `/Users/apple/Artifacts/google-reviews-cli/`, `pii_redacted: true`) và [00-success-framework.md](file:///Users/apple/fnb-business-analyze/case-study/zen-tea/00-success-framework.md).

---

## 1. Quyết định đã chốt (`v2.0`)

- **Thông điệp cốt lõi:** Zen Tea Biên Hòa ít quảng bá hương vị trà sữa, nhưng giữ chất lượng nền ổn định ở trà sữa và trân châu, cộng với hàng chờ từ một quầy gọi món đơn lẻ tại Võ Thị Sáu đóng vai trò **bằng chứng hữu hình (physical evidence)** kéo khách đi ngang ghé thử và củng cố niềm tin qua độ dày đánh giá trên Google Maps.
- **Loại trừ có chủ đích:** Không đề cập `5/5` chi nhánh ngừng hoạt động ngoài Đồng Nai; **cắt hẳn** đoạn `14/23` combo quà/thú bông và quảng cáo bài hát Meta Ad Library (giữ mạch thuần vị nền + hàng chờ + độ dày review); **gỡ link `00-success-framework.md`** khỏi Footer công khai để tránh rò phạm vi; **không đưa nhãn `T1/T2/T3`** hay từ `"giả định"`/`"giả thuyết"` vào bản đọc công khai.
- **Ngày tháng gọn nhẹ:** `0` ngày đầy đủ `dd/MM/yyyy` phía trên `#method`; `#tldr` có **`0` số, `0` ngày**; toàn bộ ngày kiểm chứng kỹ thuật (`31/12/2026`, `01/01/2027`, `02/01/2027`) và `6` ngày tăng đột biến năm `2026` gom về `#method`.
- **Biểu đồ & UI:**
  - **Timeline ngang** (`< 40em` tự xoay dọc) thay bảng đối thủ Mục `1`, hiển thị `MM/yyyy` và **logo SVG thật tải cục bộ** (`assets/logos/*.svg`) kèm ghi chú nhãn hiệu (mốc Phúc Long: `05–06/2021`).
  - **Biểu đồ tròn (`Pie Chart`)** `Trà sữa (263)` ↔ `Trân châu (76)`: bỏ nút gạt `6` ngày đột biến; **hover** hiện ngay chi tiết lý do khen/chê, số lượng và `%`, **click/tap** ghim bảng chi tiết kèm trích dẫn mẫu.
  - **Thẻ Google Review ẩn danh (nền Sáng `#ffffff`):** Đã kiểm tra `case-study/_design-system/` (`tokens.css`, `essay.css`, `components.css`) — **không hỗ trợ `prefers-color-scheme: dark`**, nên dùng card Sáng đồng bộ `#faf7f2` / `#ffffff`.
  - **Dải `4` ô chỉ số nhanh (`kpi-strip`):** Đã bỏ theo yêu cầu của owner để trang mở đầu gọn gàng, `#tldr` giữ đúng `0` số, `0` ngày.
- **Track triển khai mặc định:** **Track A** (bài phân tích tinh gọn, không bịa P&L, không dùng ảnh minh họa AI; `og:image` chụp từ tiêu đề và biểu đồ của bài).
- **Quy chuẩn hành văn (`vietnamese-hospitality-travel`):** Tiền tệ `37.000 ₫`, giờ `24h` (`22:00`), ngày `dd/MM/yyyy` chỉ dùng ở `#method`/thẻ review/bảng tra cứu, không dùng `LAW001` (*"ngon nhất"*, *"duy nhất"*), không `PLAIN006` (gạch ngang giữa câu), không ký tự `★` thô trong HTML (dùng chữ `"sao"` hoặc inline Lucide `star` SVG).

---

## 2. Toàn văn nội dung Case Study (bản sạch `v2.0` để dựng HTML)

> Ghi chú nội bộ: các dòng đánh dấu `[Slot: ...]` và `[Component: ...]` chỉ là bản đồ lắp ráp HTML. Toàn bộ văn xuôi dưới đây là chữ thật hiển thị trên GitHub Pages (`0` nhãn `T1/T2/T3`, `0` `"giả định"`/`"giả thuyết"`, `0` ngày đầy đủ `dd/MM/yyyy` phía trên `#method`).

### `[Slot: header.masthead]`
- **Brand:** `Zen Tea Biên Hòa`
- **Meta:** `01/2027 · 7 phút đọc`
- **Nav (`nav.chapter-nav`):** `Tóm tắt` (`#tldr`) · `1. Vị nền` (`#act-baseline`) · `2. 1 máy POS` (`#act-pos`) · `3. Điểm chạm` (`#act-cx`) · `4. Giới hạn` (`#act-reality`) · `Nguồn` (`#method`)

---

### `[Slot: section.hero]`
- **Kicker:** `Nghiên cứu trải nghiệm khách hàng · F&B Việt Nam`
- **H1:** `Zen Tea không chạy quảng cáo tự khen vị trà, mà để hàng chờ trước một quầy gọi món gợi tò mò thay mình`
- **Deck:** `Phân tích đánh giá Google Maps của các chi nhánh Zen Tea tại Đồng Nai cho thấy vị nền ổn định, hàng chờ trước một quầy order tại Võ Thị Sáu và độ dày đánh giá đã tạo nên vòng lặp niềm tin bền bỉ.`

---

### `[Slot: section.tldr-card#tldr]` *(0 số, 0 ngày tháng)*
**Tóm tắt nhanh**

- **Giữ vị nền ổn định.** Thương hiệu ít quảng bá hương vị trà. Dù vậy, thực khách vẫn đánh giá cao trà sữa và độ tươi dẻo của trân châu.
- **Hàng chờ mặt tiền tạo sức hút.** Nhiều phản hồi ghi nhận quán chỉ mở quầy gọi món đơn lẻ. Dưới góc nhìn phân tích, hàng xếp dài tại Võ Thị Sáu là **bằng chứng hữu hình (physical evidence)** cho khách mới.
- **Niềm tin đi kèm đánh đổi.** Cảnh đông đúc khiến người bận rộn ngại chờ và chọn rời đi. Niềm tin trên Google Maps đến từ lượng phản hồi dày, không phải toàn lời khen.
- **Giới hạn ở giá và khẩu vị.** Đặt cạnh chuỗi lớn như Phúc Long, vị trà nhận khen chê tùy gu. Mức giá hiện tại cũng không còn tạo cảm giác bình dân như trước.

---

### `[Slot: aside.disclaimer-box#disclaimer]`
**Lưu ý về phạm vi dữ liệu**

Nhận định việc duy trì một máy POS tạo **bằng chứng hữu hình (physical evidence)** là góc nhìn phân tích của người viết. Bài viết không khẳng định chủ đích vận hành nội bộ. Năm `2026` xuất hiện cụm ngày tăng đột biến lượt đánh giá `5` sao và đã kiểm tra riêng tại mục Nguồn & Phương pháp; bài viết không kết luận có hành vi mua đánh giá hay đổi quà khi thiếu bằng chứng công khai. Toàn bộ tên, ảnh đại diện và số điện thoại cá nhân trong trích dẫn đều đã ẩn danh.

---

### 1. Nền vị ổn định và lợi thế đi đầu `#act-baseline`
**Ít quảng bá hương vị, nhưng lợi thế đi đầu và chất lượng nền ổn định đã mở đường**

Tại Biên Hòa năm `2016`, thị trường trà sữa chuỗi còn rất thưa. Trước khi Zen Tea xuất hiện mới chỉ có Bobapop (`2014`) và mô hình cà phê Highlands Coffee (cửa hàng Vincom mở năm `2015`). Zen Tea lập fanpage tháng `03/2016`, mở chi nhánh đầu tiên tại Phạm Văn Thuận tháng `11/2016` và khai trương điểm flagship Võ Thị Sáu tháng `05/2017`. Nhờ đó, thương hiệu đi trước phần lớn làn sóng chuỗi lớn về sau từ `2` đến `8` năm.

`[Component #1: Biểu đồ Timeline ngang — < 40em tự xoay dọc; 9 thương hiệu kèm logo SVG thật cục bộ và mốc MM/yyyy; chi tiết mục 3.1]`

Dòng giới thiệu trên trang chính thức của Zen Tea chỉ ghi *“Chỉ có chất lượng”*. Thương hiệu hiếm khi nhấn mạnh lời tự khen về hương vị trà sữa trên truyền thông.

Muốn thuyết phục khách bằng hàng chờ, nền sản phẩm phải đủ tốt để giữ người uống sau ly đầu tiên. Dữ liệu `1.531` đánh giá có chữ (trong tổng `2.831` đánh giá tại `5` chi nhánh Đồng Nai) củng cố nhận định nền tảng này. Hai nhóm nước lõi được nhắc nhiều nhất là **trà sữa** (`263` lượt) và **trân châu** (`76` lượt), đều đạt tỷ lệ khen cao.

`[Component #2: Biểu đồ tròn tương tác Trà sữa (263) ↔ Trân châu (76) — hover hiện chi tiết lý do khen/chê, số lượng và %; click/tap ghim panel chi tiết; chi tiết mục 3.2]`

Ở nhóm trà sữa, lời khen tập trung mạnh vào độ hợp vị, vị trà đậm rõ và mùi thơm. Phản hồi chê chủ yếu xoay quanh lượng nước ít, nhiều đá hoặc lệch độ ngọt. Ở nhóm trân châu, điểm nổi bật nằm ở yếu tố tươi tự làm, độ dẻo dai và viên to đặc trưng. Đáng chú ý, trong cả `9` phản hồi tiêu cực về trân châu, **không có lượt nào (`0%`) chê hương vị hay kết cấu gốc**. Toàn bộ `9` trường hợp đều là lỗi thực thi hoặc cảm nhận mức giá khẩu phần.

Zen Tea giữ được nền sản phẩm đủ thuyết phục nhưng ít nhắc đến điều đó trên mạng xã hội. Với thực khách chưa từng ghé quán, dấu hiệu nào đã thay thương hiệu lên tiếng?

---

### 2. Một quầy gọi món ở mặt tiền Võ Thị Sáu `#act-pos`
**Hàng chờ sáu năm ngoài mặt tiền và đánh đổi với khách bận rộn**

Tại chi nhánh flagship `41–43` Võ Thị Sáu, lưu lượng khách dồn rất mạnh về buổi tối. Dữ liệu giờ cao điểm trên Google Maps cho thấy ban ngày công suất chỉ khoảng `23–35%`, nhưng đến `22:00` cuối tuần lại chạm ngưỡng `100%`. Lượng khách dồn cùng lúc khiến chỉ cần một quầy gọi món là hàng chờ lập tức tràn ra mặt tiền.

Đánh giá của khách hàng từ năm `2020` đến năm `2026` liên tục ghi nhận tình trạng này. Có tổng cộng `10` đánh giá nhắc trực tiếp tới việc chỉ có `1` máy tính tiền, `1` quầy order hoặc đề nghị mở thêm quầy thứ hai (`9` tại Võ Thị Sáu và `1` tại Phạm Văn Thuận).

> **Dù xuất phát từ lựa chọn vận hành hay do chưa mở rộng quầy suốt 6 năm, một máy POS tại Võ Thị Sáu vẫn tạo bằng chứng hữu hình (physical evidence) ở mặt tiền.**

Trong thiết kế trải nghiệm khách hàng (CX), **bằng chứng hữu hình (physical evidence)** là những dấu hiệu nhìn thấy trực tiếp tại điểm chạm. Chúng giúp người chưa từng dùng dịch vụ đánh giá nhanh chất lượng bên trong. Người chạy xe ngang ngã tư Võ Thị Sáu nhìn thấy hàng xếp dài trước quầy gọi món mỗi tối. Hàng chờ kéo dài qua nhiều năm gửi đi tín hiệu đáng tin cậy hơn lời giới thiệu từ thương hiệu.

Tuy nhiên, cách lý giải này cũng đi kèm đánh đổi rõ rệt. **Hàng chờ dài kéo khách tò mò vào cửa, nhưng đồng thời khiến khách quen và người bận rộn chọn rời đi.** Từ tháng `08/2020` đến tháng `05/2026`, dữ liệu ghi nhận `5` đánh giá thể hiện sự e ngại vì phải chờ lâu hoặc bỏ đi khi thấy hàng dài.

`[Component #3a: Khối thẻ Google Review ẩn danh nền Sáng — 2 tab gộp không nhân đôi thẻ: “1 máy POS / 1 quầy (10)” | “Ngại chờ & bỏ đi (5)”; chi tiết mục 3.3]`

Chi phí cơ hội của hàng chờ nổi bật ngoài mặt tiền là một phần khách vội chọn rời đi. Đổi lại, dòng người chờ gợi mở bước tiếp theo cho khách hàng mới.

---

### 3. Hành trình từ mặt tiền đến Google Maps `#act-cx`
**Từ ánh nhìn ngoài đường đến bước kiểm chứng qua độ dày đánh giá**

Hành trình của khách hàng mới thường đi qua ba điểm chạm liên tiếp:

`[Sơ đồ luồng 3 điểm chạm — inline SVG/CSS]`
1. **Điểm chạm 1 (Mặt tiền):** Đi ngang thấy hàng xếp dài và quán sáng đèn về đêm, nảy sinh tò mò trước khi quyết định rẽ vào.
2. **Điểm chạm 2 (Kiểm chứng):** Mở Google Maps đọc đánh giá để yên tâm trước khi trả mức giá hơn `50.000 ₫` cho một ly nước.
3. **Điểm chạm 3 (Quyết định):** Ghé uống thử với kỳ vọng cao. Trải nghiệm sau đó phân nhánh thành quay lại hoặc thất vọng vì không hợp gu.

Trong tập dữ liệu, có **`17` đánh giá** tường thuật rõ việc khách ghé thử vì đi ngang thấy đông, nghe đồn nổi tiếng ở Biên Hòa hoặc đọc review trước đó (`9` lượt chấm `4–5` sao, `8` lượt chấm `1–3` sao).

`[Component #3b: Khối thẻ Google Review ẩn danh nền Sáng — “Đi ngang & Nghe review (17)” có lọc phụ 4–5 sao (9) / 1–3 sao (8)]`

Nhiều người cho rằng khi mở Google Maps, khách sẽ thấy ngay một dãy đánh giá chỉ toàn `5` sao ở đầu trang. **Kiểm tra trực tiếp trên `ZEN Tea - Võ Thị Sáu` đầu tháng `01/2027` cho thấy thực tế khác.** Khi giữ nguyên bộ lọc mặc định **`Most relevant` (Phù hợp nhất)**, `10` đánh giá đầu tiên gồm `5` bài `5` sao, `1` bài `4` sao và **`4` bài `1` sao**. Không có bài `2–3` sao. Điểm trung bình riêng `10` bài đầu là **`3,30` sao**, thấp hơn mức `4,1` sao của toàn chi nhánh.

`[Biểu đồ thanh ngang mini: Phân bổ sao trong 10 đánh giá đầu chế độ Most relevant + 4 nhãn chủ đề nổi bật: spacious space · 70, cool and airy space · 28, beautiful view · 15, Noisy · 16]`

Cảm giác an tâm của khách mới không đến từ sự đồng thuận hoàn toàn ở `10` bài đầu. Nó đến từ **tổng khối lượng `1.300` đánh giá** với cột `5` sao đông đảo, **điểm trung bình `4,1` sao**, và các nhãn chủ đề không gian tích cực do Google tổng hợp tự động.

Dẫu vậy, kỳ vọng tăng cao cũng tạo áp lực khi thực khách đặt Zen Tea cạnh mức giá mới và các chuỗi lớn.

---

### 4. Giới hạn thực tế về giá và khẩu vị `#act-reality`
**Giới hạn của góc nhìn phân tích: Mức giá tăng dần và phép so sánh với Phúc Long**

Trong `17` đánh giá khác nhắc tên chuỗi đối thủ *(tập riêng, không trùng với `17` lượt đi ngang ở mục `3`)*, Zen Tea không tạo khoảng cách rõ rệt. Riêng với **Phúc Long**, có **`9` đánh giá riêng biệt** so sánh trực tiếp:

| Hướng so sánh với Phúc Long | Số lượng | Tóm tắt nội dung từ đánh giá |
| :--- | :---: | :--- |
| Khen vị trà sữa ngang hoặc hơn Phúc Long | `3` | “Trà thơm hơn Phúc Long nhiều” (`2020`, `5` sao); “ngon đậm đà hơn cả Phúc Long!” (`2024`, `5` sao); “đậm thơm 9-10 so vs PL” (`2026`, `5` sao). |
| Chê vị trà sữa kém hơn Phúc Long | `2` | “giá bán ngang Phúc Long… thất vọng ngay ngụm đầu tiên” (`2025`, `2` sao); “giá bằng hoặc cao hơn Phúc Long, Highlands… nhưng chất lượng nước kém hơn nhiều” (`2025`, `4` sao). |
| Bất lợi ngoài hương vị | `3` | Giá `72.000 ₫` cao hơn Phúc Long / Katinat (`2025`, `4` sao); chưa quẹt thẻ ATM như Phúc Long / Katinat (`2023`, `3` sao); thiết kế làm chưa tới (`2023`, `3` sao). |
| Khen giá rẻ hơn Phúc Long | `1` | “Giá rẻ hơn Phúc Long và Highlands” (`2023`, `5` sao). |

Những nhận xét nhắc tới các chuỗi trà sữa khác phần lớn nghiêng về phía đối thủ. Ở khía cạnh hương vị, Zen Tea đang ở thế **ngang ngửa tùy khẩu vị**, không tạo khác biệt đồng đều với mọi gu trà đậm.

Cùng lúc đó, cảm nhận về giá cả đã dịch chuyển rõ rệt trên `146` đánh giá nêu trực tiếp mức giá:

| Cảm nhận giá cả | Tổng lượt | Điểm TB | `2016–2022` | `2023–2026` |
| :--- | :---: | :---: | :---: | :---: |
| Giá cao / phụ thu | **`90`** | `3,06` sao | `16` | **`74`** |
| Giá hợp lý / đáng tiền | `42` | `4,36` sao | `24` | `18` |
| Giá rẻ / bình dân / học sinh sinh viên | `14` | `4,38` sao | `12` | **`2`** *(giai đoạn `2025–2026`: `0` lượt)* |

Giá công khai trên ShopeeFood tại Võ Thị Sáu là `37.000 ₫` cho cỡ M và `49.000 ₫` cho cỡ L. Cộng trân châu tươi `14.000 ₫`, một ly hoàn chỉnh lên mức `51.000–63.000 ₫`. Thêm topping thứ hai, hóa đơn lên `77.000 ₫`. Hàng chờ mặt tiền vẫn giúp kéo khách vào lần đầu, nhưng trải nghiệm tương xứng mức giá mới quyết định khách có quay lại hay không.

**Kết luận:** Với Zen Tea tại Biên Hòa, tín hiệu hiệu quả nằm ở vị nền đủ thuyết phục, hàng chờ **bằng chứng hữu hình (physical evidence)** tại Võ Thị Sáu và độ dày đánh giá công khai. Đánh đổi của mô hình này là mất một phần khách vội và chịu áp lực chất lượng khi giá đã vượt ngưỡng `50.000 ₫` mỗi ly.

---

### `[Slot: section.method-section#method]`
**Nguồn dữ liệu, Phương pháp & Công bố minh họa**

- **Bộ dữ liệu đánh giá:** Xuất ngày `31/12/2026` bằng `google-reviews-cli` từ `5` chi nhánh Zen Tea tại Đồng Nai:
  - Võ Thị Sáu: `1.296` đánh giá, `4,12` sao.
  - Phạm Văn Thuận / Just Quality: `877` đánh giá, `4,13` sao.
  - `241` Đ. `30/4`: `214` đánh giá, `4,28` sao.
  - Trảng Dài: `251` đánh giá, `4,12` sao.
  - Long Khánh: `193` đánh giá, `3,47` sao.
  - Tổng cộng: **`2.831` đánh giá**, trong đó **`1.531` đánh giá có chữ**.
- **Phạm vi lọc sản phẩm nước:** Biểu đồ tròn tập trung vào `2` nhóm sản phẩm nước lõi nhắc nhiều nhất là trà sữa (`263` lượt) và trân châu (`76` lượt). Nhóm bánh ngọt đứng thứ hai (`120` lượt) được tách riêng khỏi bài này để giữ trọn trọng tâm phân tích nước uống. Riêng bảng so sánh Phúc Long đã kiểm chéo mã đánh giá riêng biệt (`3 + 2 + 3 + 1 = 9`).
- **Kiểm tra trực tiếp bổ sung:**
  - `masothue.com` (`MST 3603417670`, đăng ký pháp nhân ngày `31/10/2016`).
  - Meta Page Transparency (`@ZENTeaVN`, tạo trang ngày `05/03/2016`).
  - ShopeeFood Võ Thị Sáu (giá bán) và Google Maps giờ cao điểm (kiểm tra ngày `01/01/2027`).
  - Tab Reviews mặc định `Most relevant` của `ZEN Tea - Võ Thị Sáu` trên Google Maps (kiểm tra ngày `02/01/2027`, `1.300` đánh giá).
  - Các mốc khai trương đối thủ ngoài Zen Tea tổng hợp từ báo chí và dữ liệu thuế.
- **Xử lý cụm `6` ngày tăng đột biến năm `2026`:** Ghi nhận `142` đánh giá (`138` lượt `5` sao) tập trung vào các ngày `22/07`, `20/08`, `21/08`, `25/08`, `26/08` và `05/09/2026`. Cụm này làm điểm TB năm `2026` lệch từ `3,62` lên `4,01` sao. Khi loại khỏi biểu đồ tròn, tỷ lệ khen ở trà sữa chỉ đổi `-0,5` điểm `%` (`263 → 258`), trân châu chỉ đổi `-0,4` điểm `%` (`76 → 75`). Chưa có bằng chứng công khai cho thấy đây là chương trình đổi quà lấy đánh giá.
- **Bảo mật quyền riêng tư (PII):** Dữ liệu nhúng trong trang web chỉ gồm mã ẩn danh, ngày đăng `dd/MM/yyyy`, chi nhánh, điểm sao, nhãn `Local Guide`, số lượt đánh giá tài khoản và trích đoạn đã lọc sạch số điện thoại cá nhân. Không lưu tên thật, đường dẫn hồ sơ hay ảnh gốc do khách chụp.
- **Công bố minh họa AI:** Bài viết không dùng hình ảnh minh họa AI và không dùng ảnh chân dung khách hàng. Toàn bộ trực quan hóa dựa trên dữ liệu thật và thẻ văn bản ẩn danh. Logo thương hiệu trên timeline chỉ dùng để nhận diện mốc lịch sử so sánh.

---

### `[Slot: footer.site-footer]`
Liên kết quay lại trang chủ repo `fnb-business-analyze`, [Every Half Coffee Roasters](../every-half/), và [Highlands Coffee](../highlands-coffee/). *(Đã gỡ link `00-success-framework.md` khỏi Footer công khai để giữ đúng phạm vi Biên Hòa/Đồng Nai.)*

---

## 3. Đặc tả kỹ thuật các Component tương tác

### 3.1. Biểu đồ Timeline Ngang → Tự xoay dọc trên Mobile (`< 40em`)
- **Dữ liệu `9` thương hiệu (`MM/yyyy`):**
  1. `Bobapop` — `12/2014` *(tra cứu đầy đủ: `27/12/2014`)*
  2. `Highlands Coffee` *(cà phê)* — `~2009` / Vincom `08/2015` *(đặt dấu ngắt trục `//` trước `2014`)*
  3. **`ZEN Tea`** *(điểm nhấn Navy)* — dải nổi bật từ **`03/2016`** (Page) → **`11/2016`** (CN1) → **`05/2017`** (VTS)
  4. `Ding Tea` — `01/2018` *(trên trục)*
  5. `Gong Cha` — `02/2018` *(dưới trục — tránh đè với Ding Tea)*
  6. `Katinat` *(cà phê và trà)* — `02/2021` *(trên trục)*
  7. `Phúc Long` — `05–06/2021` *(dưới trục — tránh đè với Katinat)*
  8. `KOI Thé` — `09/2024` *(trên trục)*
  9. `Phê La` — `09/2024` *(dưới trục — tránh đè với KOI Thé)*
- **Responsive:**
  - **Mobile (`< 40em`):** Tự động xoay thành **timeline dọc `1` cột** (trục dọc bên trái bằng `<div class="tl-axis">` / `background: var(--border-strong)`, mỗi mốc gồm logo SVG + tên thương hiệu + `MM/yyyy` + khoảng cách so với Zen Tea). Zero horizontal overflow ở `360px` và `390px`!
  - **Tablet / Desktop (`>= 40em`):** Trục ngang xen kẽ trên/dưới (`zig-zag`), có dấu ngắt trục `//` giữa `2018→2021` và `2021→2024` để phân bố đều.
- **Logo SVG thật tải cục bộ (`assets/logos/*.svg`):**
  - Tải trước file SVG chính thức/công khai gọn nhẹ (`<= 10 KB/file`) vào `case-study/zen-tea/assets/logos/` (`0` hotlink URL ngoài để không gãy `HG-09`!).
  - Nếu thương hiệu nào không tìm được bản SVG sạch hợp lệ, hiển thị fallback monogram chữ `Inter` sắc nét và báo rõ trước khi xuất bản.
  - **Chú thích pháp lý ngay dưới biểu đồ:** *“Nhãn hiệu và logo thuộc sở hữu của các thương hiệu tương ứng; chỉ sử dụng để nhận diện mốc thời gian tại Biên Hòa.”*
  - Tuân thủ Design System: `0` hex trong `local.css`/`app.js`, không tô màu brand đối thủ lên khung UI (`DS-R02`), không viền nhấn dày 1 cạnh (`R-010`/`DS-R13`), dùng `var(--c-brand-tint)` + `var(--c-brand-border)` + `var(--c-brand-accent)` riêng cho dải Zen Tea.
- **Bảng dự phòng (`<details>`):** *“Xem bảng mốc thời gian chi tiết”* giữ đủ `dd/MM/yyyy` gốc cho ai muốn tra cứu hoặc dùng trình đọc màn hình.

### 3.2. Biểu đồ tròn tương tác (`Pie Chart`) — Trà sữa & Trân châu
- **Công nghệ:** Thuần SVG + Vanilla JS, màu đọc qua `getComputedStyle(document.documentElement)` (`R-008` / `DS-R11`): Khen (`--c-data-labor`), Hỗn hợp (`--c-data-warn`), Chê/lỗi (`--c-data-rent`), Trung lập (`--c-data-da`), đường chia `var(--surface)` `2px`.
- **Tương tác (không còn nút gạt `6` ngày đột biến):**
  1. Tab chuyển `.receipt-tabs` / `.receipt-tab`: `Trà sữa (263)` ↔ `Trân châu (76)`.
  2. **Hover vào lát bánh (Desktop):** hiện ngay popover cạnh lát gồm **tên nhóm**, **số lượng review**, **`%` trên tổng**, và **thanh ngang chi tiết lý do khen/chê kèm số lượng & `%`** (ghi rõ mẫu số và lưu ý `1` review có thể nhắc nhiều ý).
  3. **Click / Tap / Focus (Mobile + Desktop):** ghim chi tiết vào panel `aria-live="polite"` bên cạnh/bên dưới kèm `1` trích dẫn mẫu ẩn danh. Nút legend `min-height: 44px`.
  4. Chú thích mảnh dưới biểu đồ: *“Đã kiểm tra loại 6 ngày tăng đột biến năm 2026: tỷ lệ khen giảm 0,5 điểm % ở trà sữa và 0,4 điểm % ở trân châu.”*
  5. `<details>` bảng số liệu đầy đủ.

**Dữ liệu nạp vào hover popover & panel ghim:**

| Sản phẩm | Lát bánh (`n`, `%` tổng) | Chi tiết hiển thị khi hover/click |
| :--- | :--- | :--- |
| **Trà sữa** (`n = 263`) | **Khen thuần:** `195` (`74,1%`) | *(Tính trên `206` review có khen = `195` thuần + `11` hỗn hợp)* Ngon / hợp vị / đỉnh: **`178` (`86,4%`)** · Đậm vị trà / vị trà rõ: **`54` (`26,2%`)** · Thơm chung: **`27` (`13,1%`)** · Không quá ngọt / dịu: **`17` (`8,3%`)** · Béo vừa / hợp kem: **`17` (`8,3%`)** · Ổn định / giữ vị xưa: **`12` (`5,8%`)** |
| **Trà sữa** (`n = 263`) | **Vừa khen vừa chê:** `11` (`4,2%`) | Review chứa cả ý khen lẫn ý chê trên cùng món. Các ý con đã cộng vào mẫu số `206` lời khen và `39` lời chê. |
| **Trà sữa** (`n = 263`) | **Chê rõ:** `28` (`10,6%`) | *(Tính trên `39` review có chê = `28` rõ + `11` hỗn hợp)* Ít nước / không đầy ly: **`10` (`25,6%`)** · Không ngon / “dở” / khét: **`10` (`25,6%`)** · Nhạt / mất vị trà: **`7` (`17,9%`)** · Bình thường / không như review: **`7` (`17,9%`)** · Quá ngọt / giảm đường vẫn ngọt: **`7` (`17,9%`)** · Quá nhiều đá: **`6` (`15,4%`)** · Bông kem tan / kém cũ: **`2` (`5,1%`)** · Thiếu trân châu: **`2` (`5,1%`)** · Khác (`6` lỗi lẻ): **`6` (`15,4%`)** |
| **Trà sữa** (`n = 263`) | **Trung lập:** `29` (`11,0%`) | Chỉ nhắc tên món, mô tả menu hoặc dịch vụ không nhận xét vị nước. |
| **Trân châu** (`n = 76`) | **Khen rõ:** `56` (`73,7%`) | *(Tính trên `56` review có khen)* Ngon / đỉnh / thích: **`44` (`78,6%`)** · Tươi / handmade / nấu mới: **`27` (`48,2%`)** · Dẻo / dai / mềm: **`19` (`33,9%`)** · Viên to / bự đặc trưng: **`9` (`16,1%`)** · Lạ miệng / signature: **`7` (`12,5%`)** |
| **Trân châu** (`n = 76`) | **Chê / lỗi thực thi:** `9` (`11,8%`) | *(Tính trên `9` review lỗi; **`0` chê vị/kết cấu gốc (`0,0%`)**)* Quên bỏ / thiếu trân châu: **`4` (`44,4%`)** · Giao nhầm loại: **`1` (`11,1%`)** · Dính cục không hút được: **`1` (`11,1%`)** · Để chung bị nở: **`1` (`11,1%`)** · Thiếu đường đen (sữa tươi trân châu đường đen): **`1` (`11,1%`)** · Giá `14.000 ₫` ít: **`1` (`11,1%`)** |
| **Trân châu** (`n = 76`) | **Trung lập:** `11` (`14,5%`) | Nhắc khuyến mãi, giá bán hoặc gợi ý gọi kèm không đánh giá chất lượng. |

### 3.3. Thẻ Google Review ẩn danh — **Giao diện Sáng (`#ffffff`)**
- **Lý do dùng card Sáng:** Đã xác minh trực tiếp `tokens.css`, `essay.css`, `components.css` **không có** `prefers-color-scheme: dark` / `data-theme`. Dùng nền `--surface: #ffffff`, viền `1px solid var(--border-subtle)`, chữ `var(--ink)`, sao `--c-data-warn` (inline Lucide `star` SVG, `0` `★` Unicode!).
- **Ẩn danh PII `100%`:** Avatar trung tính `filter: blur(2px)`; tên placeholder `"Người đánh giá ẩn danh"` `filter: blur(4px)`, `user-select: none`, `aria-hidden="true"` kèm `span.sr-only` *"Tên tác giả đã ẩn"*. Không lưu tên thật, URL profile/ảnh khách hay SĐT cá nhân.
- **Khung thẻ:** Header (avatar + tên mờ + `Local Guide · N đánh giá · CN ...` + icon `ellipsis-vertical`), `5` sao SVG + ngày `dd/MM/yyyy`, văn bản cắt `4` dòng + nút `Xem thêm / Thu gọn` (`>= 44px`, `aria-expanded`), footer hiện `"N ảnh đính kèm đã ẩn"` (nếu có) + mã `anon_...`.
- **Phân bổ `30` review riêng biệt (`32` lượt thẻ):**
  - **Mục `2.` (1 cụm 2 tab — tránh nhân đôi `2` thẻ sát nhau):**
    - Tab **`1 máy POS / 1 quầy (10)`**: `anon_73ae74e8b80d2160` (VTS `29/07/2020`, `2` sao), `anon_f78b2c2cc2e1fdb3` (VTS `12/08/2020`, `4` sao), `anon_c3a1ab702a7b00d4` (VTS `14/11/2020`, `4` sao), `anon_e33b90977116d28d` (VTS `19/03/2023`, `1` sao), `anon_41f8334964530fb8` (PVT `25/09/2023`, `3` sao), `anon_6d0535090466d0ec` (VTS `09/12/2023`, `4` sao), `anon_c039399780ad88c7` (VTS `07/07/2024`, `1` sao), `anon_055c9afbb521f748` (VTS `14/08/2024`, `3` sao), `anon_c567bdb2e49a110e` (VTS `22/02/2026`, `2` sao), `anon_898a95176c10bcb0` (VTS `07/05/2026`, `3` sao).
    - Tab **`Ngại chờ & bỏ đi (5)`**: `anon_f78b2c2cc2e1fdb3` (`12/08/2020`, `4` sao), `anon_52275dcf17198a5c` (`03/07/2022`, `5` sao), `anon_16c4ee6d12c6095f` (`23/01/2026`, `5` sao), `anon_9099b5ce43ef98fe` (`05/03/2026`, `5` sao), `anon_898a95176c10bcb0` (`07/05/2026`, `3` sao).
  - **Mục `3.`:** **`Đi ngang & Nghe review (17)`** có lọc phụ **`Tất cả (17)` / `4–5 sao (9)` / `1–3 sao (8)`**: `anon_7aa9fa95115d4d00`, `anon_df5c76c210e556a4`, `anon_b3556cac6a2249a5`, `anon_4d69d25578592c6a`, `anon_cbd83714e92541f0`, `anon_92ae0fa53b2c1cd3`, `anon_06e08922acba7d5a`, `anon_2e23213b21797170`, `anon_2ae0f04ac2df6181`, `anon_6f2dc1164eebbe60`, `anon_a87f6c1dd8127c1e`, `anon_21acae66d8ed5843`, `anon_88728fdccc04365b`, `anon_7a1254f17408f064`, `anon_7c700eed3f6e237d`, `anon_e9b72c08568ccd6d`, `anon_aef1f4db3086717e`.

---

## 4. Kiến trúc file & Xuất bản GitHub Pages

```text
case-study/zen-tea/
├── 00-success-framework.md   # Tài liệu nghiên cứu nội bộ (không link từ Footer công khai)
├── SPEC.md                   # Đặc tả & toàn văn v2.0 (file này)
├── index.html                # Liên kết ../_design-system/{tokens,essay,components}.css + local.css
├── local.css                 # Timeline ngang/dọc, pie chart, hover popover, review card, 3-touchpoint flow
├── app.js                    # State timeline, pie chart hover/pin, tab/filter/expand cards, scrollspy
├── data/
│   └── reviews-curated.json  # 30 review ẩn danh sạch PII + số liệu biểu đồ
├── assets/
│   ├── og-zen-tea.jpg        # Ảnh xem trước khi chia sẻ (chụp bố cục tiêu đề + biểu đồ)
│   └── logos/*.svg           # Logo SVG thật tải cục bộ của 9 thương hiệu (<= 10 KB/file)
└── README.md                 # Tóm tắt & hướng dẫn xem local
```

- Nền theo [tokens.css](file:///Users/apple/fnb-business-analyze/case-study/_design-system/tokens.css) `v1.3.0` (`#faf7f2`, Navy `#000080`, font duy nhất **`Inter`**, `tabular-nums`, Light-only).

---

## 5. Acceptance Criteria

- [ ] **AC-01 (Đúng phạm vi & sạch nội dung thừa):** Bám đúng toàn văn mục `2`; `0` nhắc `5/5` chi nhánh ngoài Đồng Nai; `0` đoạn `14/23` combo quà/thú bông; `0` nguồn ma `menu.tominh.vn`; `0` nhãn `T1/T2/T3`; `0` chữ `"giả định"`/`"giả thuyết"`; `0` chữ `"Hồi 1–4"`; Footer không link trực tiếp `00-success-framework.md`.
- [ ] **AC-02 (`#tldr` tối giản):** `0` chữ số, `0` `%`/`₫`/`sao`, `0` ngày tháng bên trong `#tldr`.
- [ ] **AC-03 (Ngày tháng gọn & câu chốt):** `0` ngày đầy đủ `dd/MM/yyyy` phía trên `#method`. Câu chốt Mục `2` giữ đúng cụm **`bằng chứng hữu hình (physical evidence)`**, nêu rõ góc nhìn phân tích (không khẳng định chủ đích nội bộ).
- [ ] **AC-04 (Đủ phản biện & khớp số `1:1`):** Đủ mục **Đánh đổi**, **`Most relevant`** (`3,30` sao, `4` bài `1` sao), **Phúc Long** (`9` đánh giá riêng biệt: `3 / 2 / 3 / 1`), **giá cả** (`90 / 42 / 14`), **Trân châu lỗi `9/9`** (`0` chê vị gốc).
- [ ] **AC-05 (Sạch PII):** Grep `index.html`, `app.js`, `data/reviews-curated.json`: `0` tên thật, `0` URL ảnh/profile khách, `0` SĐT cá nhân. Avatar & tên giả làm mờ bằng CSS.
- [ ] **AC-06 (Tiếng Việt chuẩn):** `validate_copy.py --strict` trên text trích từ `index.html`: **`0` errors**, **`0 PLAIN006`**, **`0 PLAIN007`**, **`0 LAW001`**; `0` `★` thô.
- [ ] **AC-07 (Timeline ngang/dọc + logo SVG cục bộ):** Hiển thị đủ `9` thương hiệu kèm `MM/yyyy` (Phúc Long `05–06/2021`), zig-zag trên `>= 40em`, **tự xoay dọc** trên `< 40em` (`0` overflow ở `360px`/`390px`), logo nằm cục bộ tại `assets/logos/*.svg` (`0` hotlink), có ghi chú nhãn hiệu và `<details>` bảng dự phòng.
- [ ] **AC-08 (Pie chart hover & tap):** Không có nút gạt `6` ngày đột biến trên biểu đồ chính. Hover từng miếng hiện popover gồm nhóm, số lượng, `%`, và danh sách lý do khen/chê kèm số lượng & `%`; click/tap ghim panel `aria-live="polite"` + trích dẫn mẫu; `<details>` bảng dự phòng.
- [ ] **AC-09 (Google Review cards nền Sáng):** Nền `--surface: #ffffff`, đủ `10` / `5` / `17` thẻ (`9` thẻ `4–5` sao / `8` thẻ `1–3` sao), nút `Xem thêm / Thu gọn` đạt `>= 44px`, `aria-expanded`.
- [ ] **AC-10 (Design System `DS-R01..16`):** `verify_design_system.py --slug zen-tea` → `0` failures (`0` hex rời CSS/JS, `0` `@media px`, `0` raw `font-size`, `0` inline `style=""`, `0` viền nhấn 1 cạnh `R-010`, chỉ `Inter`, chỉ Lucide inline SVG `aria-hidden="true"`).
- [ ] **AC-11 (Web QA `HG-07..11` & Rubric):** `verify_web_qa.py --project-dir case-study/zen-tea --capture-screenshots <scratch-dir> --skip-contract` exit `0` (`0` emoji thô, `og:image` cục bộ, `0` lỗi JS/console/ảnh, `0` overflow `390×844` & `360×740`, pass smoke test hover/click/tab/drawer/expand). Soi ảnh `1440×900`, `1280×720`, `390×844`, `360×740` qua `read_file`; Checker sạch context theo [rubric-v1.md](file:///Users/apple/fnb-business-analyze/case-study/_design-system/ontology/rubric-v1.md) đạt `min(C1..C4) >= 3`.
- [ ] **AC-12 (Xuất bản GitHub Pages):** `git status` sạch file tạm; **chỉ `commit/push` sau khi owner duyệt**; xác nhận URL live trả HTTP `200`, tải đủ JSON/SVG/CSS/JS.
