# Nghiên cứu trải nghiệm khách hàng: Zen Tea Biên Hòa

Trang phân tích tương tác tĩnh (zero build step, GitHub Pages ready) về cách Zen Tea Biên Hòa tạo niềm tin qua vị nền ổn định, hàng chờ trước một quầy gọi món tại Võ Thị Sáu và độ dày đánh giá công khai trên Google Maps.

## Chạy xem trước tại máy

```sh
python3 -m http.server 8000
```

Mở: `http://localhost:8000/case-study/zen-tea/`

## Cấu trúc chính

- `index.html` — Khung nội dung chính, liên kết trực tiếp `../_design-system/{tokens,essay,components}.css`
- `local.css` — Layout riêng cho timeline ngang/dọc, biểu đồ tròn tương tác và thẻ Google Review ẩn danh
- `app.js` — Logic biểu đồ, bộ lọc thẻ review, nút mở rộng, thanh tiến độ và mục lục cuộn
- `data/reviews-curated.json` — Tập 30 đánh giá đã ẩn danh PII và số liệu tổng hợp
- `assets/logos/` — Logo thương hiệu cục bộ phục vụ nhận diện mốc thời gian (chữ cái thay thế nếu thiếu file SVG công khai)
- `assets/og-zen-tea.jpg` — Ảnh xem trước khi chia sẻ liên kết
- `SPEC.md` — Đặc tả nội dung và tiêu chí nghiệm thu

## Quyền riêng tư & Nhãn hiệu

Toàn bộ tên tác giả, ảnh đại diện, đường dẫn hồ sơ và số điện thoại cá nhân trong đánh giá đều đã được ẩn danh trước khi nhúng vào JSON. Nhãn hiệu và logo các chuỗi cà phê/trà trên timeline thuộc sở hữu của các thương hiệu tương ứng, chỉ dùng để minh họa mốc lịch sử tại Biên Hòa.
