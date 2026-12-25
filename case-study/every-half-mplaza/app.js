/* ==========================================================================
   Every Half mPlaza (Unit 10C) — Interactive Visual Essay Logic
   Data loaded 1-to-1 from Stage 3 Base-only CSV files. Zero raw emojis.
   ========================================================================== */

const MPLAZA_DATA = {
  "capex": [
    {
      "Row_ID": "1",
      "Section": "Thiết bị",
      "Item_VI": "Máy pha espresso La Marzocco 2G (đen nhám)",
      "Base_70m2_M_VND": "310.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Dòng Linea PB 2G tham khảo (lamarzoccovietnam, kiennambarista)"
    },
    {
      "Row_ID": "2",
      "Section": "Thiết bị",
      "Item_VI": "Máy xay espresso Anfim Milano #1",
      "Base_70m2_M_VND": "49.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Dòng Pratica tham khảo (kiennambarista, phadincoffee)"
    },
    {
      "Row_ID": "3",
      "Section": "Thiết bị",
      "Item_VI": "Máy xay espresso Anfim Milano #2",
      "Base_70m2_M_VND": "49.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Dòng Pratica tham khảo (kiennambarista, phadincoffee)"
    },
    {
      "Row_ID": "4",
      "Section": "Thiết bị",
      "Item_VI": "Máy xay single-dose nằm ngang",
      "Base_70m2_M_VND": "40.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Phân khúc Mazzer Philos / Option-O Lagom P64 (homebarista, ditek)"
    },
    {
      "Row_ID": "5",
      "Section": "Thiết bị",
      "Item_VI": "Tủ mát giữ lạnh Kegerator (âm quầy)",
      "Base_70m2_M_VND": "17.0",
      "Evidence_Tier": "T1(hệ thống)+T2(giá)",
      "Notes": "Giữ 4 keg lạnh 2-4°C (ducminhhoreca, kegoutlet)"
    },
    {
      "Row_ID": "6",
      "Section": "Thiết bị",
      "Item_VI": "Bộ 4 keg inox 19L (đựng Cold Brew)",
      "Base_70m2_M_VND": "6.0",
      "Evidence_Tier": "T1(hệ thống)+T2(giá)",
      "Notes": "1,5 tr/keg"
    },
    {
      "Row_ID": "7",
      "Section": "Thiết bị",
      "Item_VI": "Bình khí Nitơ (N2) và van giảm áp đa cổng",
      "Base_70m2_M_VND": "3.0",
      "Evidence_Tier": "T1(hệ thống)+T2(giá)",
      "Notes": "Đồng hồ chỉnh áp riêng từng vòi"
    },
    {
      "Row_ID": "8",
      "Section": "Thiết bị",
      "Item_VI": "Tháp và 4 vòi rót Cold Brew/Nitro inox 304",
      "Base_70m2_M_VND": "14.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Inox 304 chống ăn mòn axit cà phê (kegoutlet)"
    },
    {
      "Row_ID": "9",
      "Section": "Thiết bị",
      "Item_VI": "Bộ 4 màn hình hiển thị vị trên vòi tap",
      "Base_70m2_M_VND": "10.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "2,5 tr/màn hình"
    },
    {
      "Row_ID": "10",
      "Section": "Thiết bị",
      "Item_VI": "Tủ kính trưng bày bánh ngọt 1,2m",
      "Base_70m2_M_VND": "32.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Cỡ 1,2m phổ thông - cao cấp (dienmaybigstar, meta)"
    },
    {
      "Row_ID": "11",
      "Section": "Thiết bị",
      "Item_VI": "Máy làm đá công nghiệp (phòng STAFF ONLY)",
      "Base_70m2_M_VND": "70.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Hoshizaki / Scotsman ~80-100 kg/ngày (beptoancau, thienbinhgroup)"
    },
    {
      "Row_ID": "12",
      "Section": "Thiết bị",
      "Item_VI": "Bàn mát inox âm quầy #1 (1,5-1,8m)",
      "Base_70m2_M_VND": "29.0",
      "Evidence_Tier": "T2",
      "Notes": "Berjaya 1,8m (anybuy, tanlocphat)"
    },
    {
      "Row_ID": "13",
      "Section": "Thiết bị",
      "Item_VI": "Bàn mát inox âm quầy #2 (1,5-1,8m)",
      "Base_70m2_M_VND": "29.0",
      "Evidence_Tier": "T2",
      "Notes": "Berjaya 1,8m (anybuy, tanlocphat)"
    },
    {
      "Row_ID": "14",
      "Section": "Thiết bị",
      "Item_VI": "Máy đun nước nóng tự động 95°C (Water Boiler)",
      "Base_70m2_M_VND": "4.5",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Dòng thương mại quầy bar"
    },
    {
      "Row_ID": "15",
      "Section": "Thiết bị",
      "Item_VI": "Hệ lọc nước RO / Pentair Everpure",
      "Base_70m2_M_VND": "7.0",
      "Evidence_Tier": "T2",
      "Notes": "Bảo vệ nồi hơi La Marzocco (karofivietnam, daiquangcoffeemaker)"
    },
    {
      "Row_ID": "16",
      "Section": "Thiết bị",
      "Item_VI": "Ấm đun cổ ngỗng #1 (Hario Buono / Fellow Stagg)",
      "Base_70m2_M_VND": "3.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Ấm điện chuyên dụng pour-over (icup, fellow.vn)"
    },
    {
      "Row_ID": "17",
      "Section": "Thiết bị",
      "Item_VI": "Ấm đun cổ ngỗng #2 (Hario Buono / Fellow Stagg)",
      "Base_70m2_M_VND": "3.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Ấm điện chuyên dụng pour-over (icup, fellow.vn)"
    },
    {
      "Row_ID": "18",
      "Section": "Thiết bị",
      "Item_VI": "Bồn rửa inox âm quầy (trạm pour-over)",
      "Base_70m2_M_VND": "2.5",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Inox 304 có khay thoát nước"
    },
    {
      "Row_ID": "19",
      "Section": "Thiết bị",
      "Item_VI": "Vòi nước lọc / rửa âm quầy",
      "Base_70m2_M_VND": "1.5",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Vòi cổ ngỗng inox tại trạm bar"
    },
    {
      "Row_ID": "20",
      "Section": "Thiết bị",
      "Item_VI": "Cân điện tử pha chế #1",
      "Base_70m2_M_VND": "2.0",
      "Evidence_Tier": "T2",
      "Notes": "Hario / Brewista / Timemore (icup, sieuthicafe)"
    },
    {
      "Row_ID": "21",
      "Section": "Thiết bị",
      "Item_VI": "Cân điện tử pha chế #2",
      "Base_70m2_M_VND": "2.0",
      "Evidence_Tier": "T2",
      "Notes": "Hario / Brewista / Timemore (icup, sieuthicafe)"
    },
    {
      "Row_ID": "22",
      "Section": "Thiết bị",
      "Item_VI": "Phễu V60 và bình server thủy tinh (pour-over)",
      "Base_70m2_M_VND": "2.5",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Kệ sau quầy thấy 3+ bộ phễu/server"
    },
    {
      "Row_ID": "23",
      "Section": "Thiết bị",
      "Item_VI": "Dụng cụ barista espresso (tamper/ca sữa/knock box)",
      "Base_70m2_M_VND": "5.0",
      "Evidence_Tier": "T2+T3",
      "Notes": "Bộ phụ kiện quầy bar tiêu chuẩn"
    },
    {
      "Row_ID": "24",
      "Section": "Thiết bị",
      "Item_VI": "Máy tính tiền POS / iPad kèm giá đỡ quầy",
      "Base_70m2_M_VND": "7.5",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "iPOS / iPad + stand (ipos.vn)"
    },
    {
      "Row_ID": "25",
      "Section": "Thiết bị",
      "Item_VI": "Máy in bill nhiệt khổ K80 (LAN/USB)",
      "Base_70m2_M_VND": "1.5",
      "Evidence_Tier": "T1(bill)+T2(giá)",
      "Notes": "iPOS iTP76/86, Xprinter (posapp.vn)"
    },
    {
      "Row_ID": "26",
      "Section": "Thiết bị",
      "Item_VI": "Ngăn kéo đựng tiền thu ngân tự động",
      "Base_70m2_M_VND": "1.1",
      "Evidence_Tier": "T2",
      "Notes": "iCD-410 (ipos.vn)"
    },
    {
      "Row_ID": "27",
      "Section": "Thiết bị",
      "Item_VI": "Máy quẹt thẻ / QR động / Soundbox",
      "Base_70m2_M_VND": "0.8",
      "Evidence_Tier": "T1(thiết bị)+T2(giá)",
      "Notes": "Thiết bị QR động / báo tiền về"
    },
    {
      "Row_ID": "28",
      "Section": "Thiết bị",
      "Item_VI": "Hệ thống Camera an ninh",
      "Base_70m2_M_VND": "5.0",
      "Evidence_Tier": "T1(camera)+T3(giá)",
      "Notes": "Camera gắn trần tại quầy & kho"
    },
    {
      "Row_ID": "29",
      "Section": "Thiết bị",
      "Item_VI": "Hệ thống Wifi doanh nghiệp (Router/AP)",
      "Base_70m2_M_VND": "3.0",
      "Evidence_Tier": "T2+T3",
      "Notes": "Chịu tải khách & POS/app"
    },
    {
      "Row_ID": "30",
      "Section": "Thiết bị",
      "Item_VI": "Hệ thống loa và ampli nhạc nền",
      "Base_70m2_M_VND": "5.0",
      "Evidence_Tier": "T2+T3",
      "Notes": "Loa âm trần / gắn tường"
    },
    {
      "Row_ID": "SUB_A",
      "Section": "Subtotal",
      "Item_VI": "Tổng phụ A - Thiết bị quầy bar, kho phụ và công nghệ",
      "Base_70m2_M_VND": "714.9",
      "Evidence_Tier": "Derived",
      "Notes": ""
    },
    {
      "Row_ID": "31",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Thiết kế (kiến trúc + 3D + bản vẽ MEP/PCCC)",
      "Base_70m2_M_VND": "18.0",
      "Evidence_Tier": "T2",
      "Notes": "~250k/m2 x 70 m2 (thegioisonsi)"
    },
    {
      "Row_ID": "32",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Thi công phần thô, sàn, tường ốp gỗ, vách STAFF ONLY",
      "Base_70m2_M_VND": "190.0",
      "Evidence_Tier": "T2+T3",
      "Notes": "Chuẩn khối đế hạng A, gồm phụ phí thi công đêm"
    },
    {
      "Row_ID": "33",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Trần thạch cao và dải đèn chữ L thiết kế riêng",
      "Base_70m2_M_VND": "55.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Dải đèn trần chữ L chạy dọc quầy"
    },
    {
      "Row_ID": "34",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Hệ quầy bar đảo inox xước và kệ trưng bày tường",
      "Base_70m2_M_VND": "95.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Đảo bar inox và kệ gỗ âm tường"
    },
    {
      "Row_ID": "35",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Hệ thống điện 3 pha, tủ điện và đèn spotlight",
      "Base_70m2_M_VND": "45.0",
      "Evidence_Tier": "T2",
      "Notes": "Đáp ứng tải đồng thời máy pha/đá/tủ lạnh"
    },
    {
      "Row_ID": "36",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Hệ thống cấp thoát nước và bẫy mỡ inox 304",
      "Base_70m2_M_VND": "30.0",
      "Evidence_Tier": "T2",
      "Notes": "Bẫy mỡ bắt buộc tại tòa nhà hạng A (dedcor.vn)"
    },
    {
      "Row_ID": "37",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Hệ thống điều hòa (HVAC / đấu nối Chiller-VRV)",
      "Base_70m2_M_VND": "45.0",
      "Evidence_Tier": "T2",
      "Notes": "Đấu nối hệ lạnh trung tâm tòa nhà"
    },
    {
      "Row_ID": "38",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Hệ thống PCCC (sprinkler, báo khói, chống cháy lan)",
      "Base_70m2_M_VND": "35.0",
      "Evidence_Tier": "T2",
      "Notes": "Theo thẩm duyệt PCCC tòa nhà"
    },
    {
      "Row_ID": "39",
      "Section": "Thiết kế & Thi công",
      "Item_VI": "Biển hiệu logo và nhận diện mặt tiền sảnh",
      "Base_70m2_M_VND": "30.0",
      "Evidence_Tier": "T2+T3",
      "Notes": "Khung gỗ mặt tiền & logo chữ EH"
    },
    {
      "Row_ID": "40",
      "Section": "Nội thất rời",
      "Item_VI": "Bàn tròn gỗ và ghế cong khung kim loại (~24 chỗ)",
      "Base_70m2_M_VND": "50.0",
      "Evidence_Tier": "T1(số ghế)+T2(giá)",
      "Notes": "Khớp đánh giá & ảnh ~24 chỗ ngồi"
    },
    {
      "Row_ID": "41",
      "Section": "Nội thất rời",
      "Item_VI": "Ghế băng dài (banquette) cuối quán",
      "Base_70m2_M_VND": "22.0",
      "Evidence_Tier": "T1(hình ảnh)+T2(giá)",
      "Notes": "Cuối lối đi khu bàn ghế"
    },
    {
      "Row_ID": "42",
      "Section": "Nội thất rời",
      "Item_VI": "Decor (khung tranh, cây xanh, đèn tường, rèm)",
      "Base_70m2_M_VND": "15.0",
      "Evidence_Tier": "T1(hình ảnh)+T3(giá)",
      "Notes": "6+ tranh tường, chậu cây kệ sau, rèm kho"
    },
    {
      "Row_ID": "43",
      "Section": "Nội thất rời",
      "Item_VI": "Ly gốm/thủy tinh, khay bưng và kệ merch ban đầu",
      "Base_70m2_M_VND": "18.0",
      "Evidence_Tier": "T1(hình ảnh)+T3(giá)",
      "Notes": "Ly tại chỗ, khay phục vụ & kệ hàng trái"
    },
    {
      "Row_ID": "SUB_B",
      "Section": "Subtotal",
      "Item_VI": "Tổng phụ B - Thiết kế, thi công Grade A và nội thất rời",
      "Base_70m2_M_VND": "648.0",
      "Evidence_Tier": "Derived",
      "Notes": ""
    },
    {
      "Row_ID": "SUB_AB",
      "Section": "Subtotal",
      "Item_VI": "Tổng phụ CapEx (A + B)",
      "Base_70m2_M_VND": "1362.9",
      "Evidence_Tier": "Derived",
      "Notes": ""
    },
    {
      "Row_ID": "CONT_5",
      "Section": "Contingency",
      "Item_VI": "Dự phòng phát sinh thi công đêm và PCCC (5%)",
      "Base_70m2_M_VND": "68.1",
      "Evidence_Tier": "T3",
      "Notes": "5% trên tổng phụ (A + B)"
    },
    {
      "Row_ID": "TOT_CAPEX",
      "Section": "Total_CapEx",
      "Item_VI": "TỔNG CapEx ĐẦU TƯ BAN ĐẦU",
      "Base_70m2_M_VND": "1431.0",
      "Evidence_Tier": "Derived",
      "Notes": "Không gồm tiền cọc mặt bằng"
    },
    {
      "Row_ID": "DEP_3M",
      "Section": "Balance_Sheet_Only",
      "Item_VI": "Tiền đặt cọc 3 tháng (thuê + CAM, chưa VAT)",
      "Base_70m2_M_VND": "330.7",
      "Evidence_Tier": "T2",
      "Notes": "Ghi Tài sản dài hạn trên Balance Sheet"
    },
    {
      "Row_ID": "UPFRONT",
      "Section": "Cash_Outlay",
      "Item_VI": "Tổng tiền mặt ban đầu (CapEx + Cọc 3 tháng)",
      "Base_70m2_M_VND": "1761.7",
      "Evidence_Tier": "Derived",
      "Notes": ""
    },
    {
      "Row_ID": "DA_48",
      "Section": "Monthly_DA",
      "Item_VI": "Khấu hao mỗi tháng (kỳ hạn 48 tháng)",
      "Base_70m2_M_VND": "29.8",
      "Evidence_Tier": "Derived",
      "Notes": "1.431,0 / 48 = 29,8 tr/tháng"
    }
  ],
  "rent": [
    {
      "Row_ID": "1",
      "Line_Item_VI": "Tiền thuê cơ sở (Base Rent, chưa VAT)",
      "Unit_Rate": "55,0 USD/m2/tháng",
      "Area_m2": "70",
      "Monthly_M_VND": "97.79",
      "P&L_Treatment": "Store Occupancy (P&L)",
      "Evidence_Tier": "T2+T3",
      "Notes": "Khối đế mPlaza từ 45+ USD/m2 (JLL); chọn 55 USD cho Unit 10C"
    },
    {
      "Row_ID": "2",
      "Line_Item_VI": "Phí quản lý chung (CAM, chưa VAT)",
      "Unit_Rate": "7,0 USD/m2/tháng",
      "Area_m2": "70",
      "Monthly_M_VND": "12.45",
      "P&L_Treatment": "Store Occupancy (P&L)",
      "Evidence_Tier": "T2",
      "Notes": "6,5-7,5 USD/m2/tháng chuẩn LEED Platinum (Savills/SaigonOffice)"
    },
    {
      "Row_ID": "RENT_EX",
      "Line_Item_VI": "Tổng chi phí mặt bằng trên P&L (chưa VAT)",
      "Unit_Rate": "62,0 USD/m2/tháng",
      "Area_m2": "70",
      "Monthly_M_VND": "110.24",
      "P&L_Treatment": "Store Occupancy (P&L)",
      "Evidence_Tier": "Derived",
      "Notes": "Dùng làm tử số điểm hòa vốn P&L"
    },
    {
      "Row_ID": "3",
      "Line_Item_VI": "Thuế GTGT đầu vào mặt bằng (VAT 10%)",
      "Unit_Rate": "10%",
      "Area_m2": "70",
      "Monthly_M_VND": "11.02",
      "P&L_Treatment": "Thuế GTGT khấu trừ (BS)",
      "Evidence_Tier": "T1(Luật)",
      "Notes": "Doanh nghiệp kê khai VAT khấu trừ không tính vào chi phí P&L"
    },
    {
      "Row_ID": "RENT_IN",
      "Line_Item_VI": "Tổng tiền mặt trả hàng tháng (quy đổi từ kỳ quý)",
      "Unit_Rate": "68,2 USD/m2/tháng",
      "Area_m2": "70",
      "Monthly_M_VND": "121.26",
      "P&L_Treatment": "Cash Flow (trả theo quý)",
      "Evidence_Tier": "Derived",
      "Notes": "Thanh toán 3 tháng/lần (~363,7 tr/quý)"
    },
    {
      "Row_ID": "DEP_3M",
      "Line_Item_VI": "Tiền đặt cọc 3 tháng (thuê + CAM, chưa VAT)",
      "Unit_Rate": "3 tháng",
      "Area_m2": "70",
      "Monthly_M_VND": "330.7",
      "P&L_Treatment": "Tài sản dài hạn (BS)",
      "Evidence_Tier": "T2",
      "Notes": "Hoàn trả cuối kỳ hạn hợp đồng 3-5 năm"
    }
  ],
  "labor": [
    {
      "Row_ID": "1",
      "Position_VI": "Store Manager (SM - Quản lý cửa hàng)",
      "Hours_Per_Month": "208",
      "Gross_M_VND": "14.50",
      "Employer_SI_21_5pct_M_VND": "3.12",
      "Accrual_13th_8_33pct_M_VND": "1.21",
      "Loaded_Total_M_VND": "18.83",
      "Evidence_Tier": "T2(lương)+T3(định biên)",
      "Notes": "Tin tuyển Every Half ghi Thỏa thuận; proxy chuỗi cà phê TP.HCM"
    },
    {
      "Row_ID": "2",
      "Position_VI": "Shift Supervisor (Giám sát ca)",
      "Hours_Per_Month": "208",
      "Gross_M_VND": "10.80",
      "Employer_SI_21_5pct_M_VND": "2.32",
      "Accrual_13th_8_33pct_M_VND": "0.90",
      "Loaded_Total_M_VND": "14.02",
      "Evidence_Tier": "T2(lương)+T3(định biên)",
      "Notes": "Tin tuyển Every Half ghi Thỏa thuận; proxy F&B TP.HCM"
    },
    {
      "Row_ID": "3",
      "Position_VI": "Barista Full-time #1 (ca sáng / mở cửa)",
      "Hours_Per_Month": "208",
      "Gross_M_VND": "8.50",
      "Employer_SI_21_5pct_M_VND": "1.83",
      "Accrual_13th_8_33pct_M_VND": "0.71",
      "Loaded_Total_M_VND": "11.04",
      "Evidence_Tier": "T1(lương)+T3(định biên)",
      "Notes": "Repo S10: 7-10 tr; tin tuyển hiện tại 6-9 tr tùy vùng"
    },
    {
      "Row_ID": "4",
      "Position_VI": "Barista Full-time #2 (ca trưa-chiều / đóng cửa)",
      "Hours_Per_Month": "208",
      "Gross_M_VND": "8.50",
      "Employer_SI_21_5pct_M_VND": "1.83",
      "Accrual_13th_8_33pct_M_VND": "0.71",
      "Loaded_Total_M_VND": "11.04",
      "Evidence_Tier": "T1(lương)+T3(định biên)",
      "Notes": "Repo S10: 7-10 tr; tin tuyển hiện tại 6-9 tr tùy vùng"
    },
    {
      "Row_ID": "5",
      "Position_VI": "Barista Part-time #1 (cao điểm sáng 07:30-11:30)",
      "Hours_Per_Month": "130",
      "Gross_M_VND": "3.90",
      "Employer_SI_21_5pct_M_VND": "0.00",
      "Accrual_13th_8_33pct_M_VND": "0.00",
      "Loaded_Total_M_VND": "3.90",
      "Evidence_Tier": "T1(đơn giá)+T3(giờ)",
      "Notes": "Tin tuyển ghi 28k-33k/giờ -> dùng 30k/giờ"
    },
    {
      "Row_ID": "6",
      "Position_VI": "Barista Part-time #2 (cao điểm trưa 10:30-14:30)",
      "Hours_Per_Month": "130",
      "Gross_M_VND": "3.90",
      "Employer_SI_21_5pct_M_VND": "0.00",
      "Accrual_13th_8_33pct_M_VND": "0.00",
      "Loaded_Total_M_VND": "3.90",
      "Evidence_Tier": "T1(đơn giá)+T3(giờ)",
      "Notes": "Tin tuyển ghi 28k-33k/giờ -> dùng 30k/giờ"
    },
    {
      "Row_ID": "7",
      "Position_VI": "Barista Part-time #3 (giao ca / chiều / bù nghỉ FT)",
      "Hours_Per_Month": "140",
      "Gross_M_VND": "4.20",
      "Employer_SI_21_5pct_M_VND": "0.00",
      "Accrual_13th_8_33pct_M_VND": "0.00",
      "Loaded_Total_M_VND": "4.20",
      "Evidence_Tier": "T1(đơn giá)+T3(giờ)",
      "Notes": "Tin tuyển ghi 28k-33k/giờ -> dùng 30k/giờ"
    },
    {
      "Row_ID": "BASE_TOTAL",
      "Position_VI": "TỔNG LƯƠNG ĐẦY ĐỦ CƠ SỞ (chưa gồm KPCĐ 2%)",
      "Hours_Per_Month": "1232",
      "Gross_M_VND": "54.30",
      "Employer_SI_21_5pct_M_VND": "9.09",
      "Accrual_13th_8_33pct_M_VND": "3.52",
      "Loaded_Total_M_VND": "69.19",
      "Evidence_Tier": "Derived",
      "Notes": "~41,1 giờ công/ngày; cộng KPCĐ 2% FT (+0,85 tr) = 67,77 tr"
    }
  ],
  "opex": [
    {
      "Row_ID": "E1",
      "Section": "Electricity_kWh",
      "Item_VI": "Máy pha La Marzocco 2G (4,6 kW, bật ~11,5h)",
      "Driver_Basis": "20 kWh/ngày",
      "Base_Value": "1.91",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(item)+T2(EVN)",
      "Notes": "EVN 01/11/2026 ban ngày ~3.177 đ/kWh"
    },
    {
      "Row_ID": "E2",
      "Section": "Electricity_kWh",
      "Item_VI": "2x Anfim + 1x Single-dose",
      "Driver_Basis": "0,7 kWh/ngày",
      "Base_Value": "0.07",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(item)+T2(EVN)",
      "Notes": "Xay on-demand, chạy ngắt quãng"
    },
    {
      "Row_ID": "E3",
      "Section": "Electricity_kWh",
      "Item_VI": "Tủ trưng bày bánh 1,2m (24/7)",
      "Driver_Basis": "9 kWh/ngày",
      "Base_Value": "0.86",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(item)+T2(EVN)",
      "Notes": "EVN 01/11/2026 24h ~3.188 đ/kWh"
    },
    {
      "Row_ID": "E4",
      "Section": "Electricity_kWh",
      "Item_VI": "Máy làm đá công nghiệp (24/7)",
      "Driver_Basis": "4 kWh/ngày",
      "Base_Value": "0.38",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(item)+T2(EVN)",
      "Notes": "Trong phòng STAFF ONLY"
    },
    {
      "Row_ID": "E5",
      "Section": "Electricity_kWh",
      "Item_VI": "2x Bàn mát inox âm quầy (24/7)",
      "Driver_Basis": "8 kWh/ngày",
      "Base_Value": "0.77",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2(EVN)",
      "Notes": "~4 kWh/ngày/tủ"
    },
    {
      "Row_ID": "E6",
      "Section": "Electricity_kWh",
      "Item_VI": "Tủ Kegerator 4 keg (24/7)",
      "Driver_Basis": "4 kWh/ngày",
      "Base_Value": "0.38",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(system)+T2(EVN)",
      "Notes": "Giữ 2-4°C cho 4 keg"
    },
    {
      "Row_ID": "E7",
      "Section": "Electricity_kWh",
      "Item_VI": "Boiler nước nóng 95°C (~11h)",
      "Driver_Basis": "4,5 kWh/ngày",
      "Base_Value": "0.43",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(item)+T2(EVN)",
      "Notes": "Tắt sau giờ đóng cửa"
    },
    {
      "Row_ID": "E8",
      "Section": "Electricity_kWh",
      "Item_VI": "Đèn trần L-shape + spotlight + 4 màn hình tap + POS/loa",
      "Driver_Basis": "7 kWh/ngày",
      "Base_Value": "0.67",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(visual)+T2(EVN)",
      "Notes": "Tổng 1.716 kWh/tháng"
    },
    {
      "Row_ID": "E_SUM",
      "Section": "Electricity_Subtotal",
      "Item_VI": "Tổng điện thiết bị và chiếu sáng",
      "Driver_Basis": "1.716 kWh/tháng",
      "Base_Value": "5.47",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "Derived",
      "Notes": "Khớp F1"
    },
    {
      "Row_ID": "F1",
      "Section": "Fixed_OpEx",
      "Item_VI": "Tiền điện thiết bị và chiếu sáng",
      "Driver_Basis": "1.716 kWh/tháng",
      "Base_Value": "5.47",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Tổng E1..E8, EVN 01/11/2026 hạ áp KD"
    },
    {
      "Row_ID": "F2",
      "Section": "Fixed_OpEx",
      "Item_VI": "Phụ phí điện lạnh / HVAC riêng (ngoài CAM)",
      "Driver_Basis": "10 kWh/ngày",
      "Base_Value": "0.95",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2+T3",
      "Notes": "Dự phòng nếu tòa tính riêng phần lạnh"
    },
    {
      "Row_ID": "F3",
      "Section": "Fixed_OpEx",
      "Item_VI": "Nước sạch + thoát nước thải (SAWACO)",
      "Driver_Basis": "35 m3/tháng",
      "Base_Value": "0.97",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "27.690 đ/m3 chưa VAT (sawaco.com.vn)"
    },
    {
      "Row_ID": "F4",
      "Section": "Fixed_OpEx",
      "Item_VI": "Internet cáp quang doanh nghiệp",
      "Driver_Basis": "1 gói",
      "Base_Value": "0.5",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Viettel PRO / FPT Biz"
    },
    {
      "Row_ID": "F5",
      "Section": "Fixed_OpEx",
      "Item_VI": "Phần mềm bán hàng iPOS FABi",
      "Driver_Basis": "1 cửa hàng",
      "Base_Value": "0.25",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(sys)+T2(price)",
      "Notes": "Thuê bao ~250k/quán/tháng"
    },
    {
      "Row_ID": "F6",
      "Section": "Fixed_OpEx",
      "Item_VI": "Thuê máy POS ngân hàng",
      "Driver_Basis": "1 máy",
      "Base_Value": "0.15",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Miễn nếu đạt doanh số thẻ"
    },
    {
      "Row_ID": "F7",
      "Section": "Fixed_OpEx",
      "Item_VI": "Nạp khí Nitơ (N2) thực phẩm (4 vòi Nitro)",
      "Driver_Basis": "1-2 bình",
      "Base_Value": "0.4",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T1(sys)+T2(price)",
      "Notes": "180-250k/10L, 250-400k/40L"
    },
    {
      "Row_ID": "F8",
      "Section": "Fixed_OpEx",
      "Item_VI": "Bột vệ sinh máy pha Urnex Cafiza & Rinza",
      "Driver_Basis": "tháng",
      "Base_Value": "0.55",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Cafiza 210-350k, Rinza 300-350k/L"
    },
    {
      "Row_ID": "F9",
      "Section": "Fixed_OpEx",
      "Item_VI": "Nước rửa ly / hóa chất vệ sinh HoReCa",
      "Driver_Basis": "tháng",
      "Base_Value": "0.5",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Can 3,6-5L + tẩy ố ly"
    },
    {
      "Row_ID": "F10",
      "Section": "Fixed_OpEx",
      "Item_VI": "Khăn giấy rút, giấy cuộn lớn & khăn microfiber",
      "Driver_Basis": "tháng",
      "Base_Value": "1.0",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Phục vụ khách và lau quầy"
    },
    {
      "Row_ID": "F11",
      "Section": "Fixed_OpEx",
      "Item_VI": "Dịch vụ diệt côn trùng định kỳ (<100 m2)",
      "Driver_Basis": "1 lần/tháng",
      "Base_Value": "0.7",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Gói tháng chuẩn F&B"
    },
    {
      "Row_ID": "F12",
      "Section": "Fixed_OpEx",
      "Item_VI": "Bảo trì định kỳ La Marzocco, Anfim, máy đá, bàn mát",
      "Driver_Basis": "phân bổ/tháng",
      "Base_Value": "1.0",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Gói bảo dưỡng 3-6 tháng"
    },
    {
      "Row_ID": "F13",
      "Section": "Fixed_OpEx",
      "Item_VI": "Thay lõi lọc Pentair Everpure / RO",
      "Driver_Basis": "phân bổ/tháng",
      "Base_Value": "0.5",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "Lõi tinh 6-12 tháng + lõi thô"
    },
    {
      "Row_ID": "F14",
      "Section": "Fixed_OpEx",
      "Item_VI": "Bảo hiểm cháy nổ bắt buộc (tòa hạng A)",
      "Driver_Basis": "0,15%/năm",
      "Base_Value": "0.19",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "0,15%/năm x (CapEx + tồn kho) / 12"
    },
    {
      "Row_ID": "F15",
      "Section": "Fixed_OpEx",
      "Item_VI": "Bảo hiểm trách nhiệm công cộng (tòa hạng A)",
      "Driver_Basis": "phân bổ/tháng",
      "Base_Value": "0.7",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T3",
      "Notes": "Ước gói F&B hạng A ~8-9 tr/năm"
    },
    {
      "Row_ID": "F16",
      "Section": "Fixed_OpEx",
      "Item_VI": "Gửi xe máy tháng nhân viên mPlaza",
      "Driver_Basis": "4 xe",
      "Base_Value": "1.92",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T2",
      "Notes": "480.000 đ/xe/tháng tại mPlaza"
    },
    {
      "Row_ID": "F17",
      "Section": "Fixed_OpEx",
      "Item_VI": "Rác thải và vật tư vệ sinh nhỏ",
      "Driver_Basis": "tháng",
      "Base_Value": "0.5",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T3",
      "Notes": "Túi rác, cọ, găng tay"
    },
    {
      "Row_ID": "F18",
      "Section": "Fixed_OpEx",
      "Item_VI": "Marketing/sampling cục bộ & đồng phục hao mòn",
      "Driver_Basis": "tháng",
      "Base_Value": "2.0",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T3",
      "Notes": "Tách riêng khỏi ngân sách MKT HQ"
    },
    {
      "Row_ID": "F19",
      "Section": "Fixed_OpEx",
      "Item_VI": "Dự phòng sửa chữa lặt vặt",
      "Driver_Basis": "tháng",
      "Base_Value": "1.0",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "T3",
      "Notes": "Bóng đèn, ron cao su, vòi nước"
    },
    {
      "Row_ID": "F_SUM",
      "Section": "Fixed_OpEx_Total",
      "Item_VI": "TỔNG ĐỊNH PHÍ OpEx (chưa VAT)",
      "Driver_Basis": "",
      "Base_Value": "19.25",
      "Unit": "M_VND_exVAT",
      "Evidence_Tier": "Derived",
      "Notes": ""
    },
    {
      "Row_ID": "V1",
      "Section": "Variable_OpEx",
      "Item_VI": "Hoa hồng ứng dụng giao hàng",
      "Driver_Basis": "20% DT x 24% phí",
      "Base_Value": "4.8",
      "Unit": "Pct_Net_Sales",
      "Evidence_Tier": "T2+T3",
      "Notes": "Bình quân phí sàn giao hàng tại VN"
    },
    {
      "Row_ID": "V2",
      "Section": "Variable_OpEx",
      "Item_VI": "Phí thanh toán quẹt thẻ / QR cổng",
      "Driver_Basis": "bình quân",
      "Base_Value": "0.5",
      "Unit": "Pct_Net_Sales",
      "Evidence_Tier": "T2+T3",
      "Notes": "Thẻ F&B 1,2-1,4%, Napas 0,5-0,88%, VietQR tĩnh ~0%"
    },
    {
      "Row_ID": "V3",
      "Section": "Variable_OpEx",
      "Item_VI": "Phí xuất HĐĐT M-Invoice",
      "Driver_Basis": "~250đ/HĐ",
      "Base_Value": "0.26",
      "Unit": "Pct_Net_Sales",
      "Evidence_Tier": "T1(sys)+T2(price)",
      "Notes": "250đ / Net AOV 96.000đ"
    },
    {
      "Row_ID": "V_SUM",
      "Section": "Variable_OpEx_Total",
      "Item_VI": "TỔNG BIẾN PHÍ OpEx (% Net Sales)",
      "Driver_Basis": "",
      "Base_Value": "5.56",
      "Unit": "Pct_Net_Sales",
      "Evidence_Tier": "Derived",
      "Notes": ""
    }
  ],
  "cogs": [
    {
      "Row_ID": "1",
      "Category": "Cà phê truyền thống",
      "Item_Name_Menu": "Cà phê đen",
      "Gross_Price_VND": "50000",
      "Net_Price_VND": "44444",
      "COGS_VND": "6500",
      "COGS_Pct": "14.6%",
      "Assumed_Mix_Pct_T3": "4.0%",
      "Weighted_COGS_Contrib_Pct": "0.59%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "20g Fine Robusta (3,3k) + bao bì/đá/RO (3,2k)"
    },
    {
      "Row_ID": "2",
      "Category": "Cà phê truyền thống",
      "Item_Name_Menu": "Cà phê sữa",
      "Gross_Price_VND": "50000",
      "Net_Price_VND": "44444",
      "COGS_VND": "8800",
      "COGS_Pct": "19.8%",
      "Assumed_Mix_Pct_T3": "11.0%",
      "Weighted_COGS_Contrib_Pct": "2.18%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "20g Fine Robusta (3,3k) + sữa đặc (2,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "3",
      "Category": "Cà phê truyền thống",
      "Item_Name_Menu": "Bạc xỉu",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "10800",
      "COGS_Pct": "20.2%",
      "Assumed_Mix_Pct_T3": "5.0%",
      "Weighted_COGS_Contrib_Pct": "1.01%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "20g Fine Robusta (3,3k) + sữa đặc/tươi (4,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "4",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Americano",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "7500",
      "COGS_Pct": "14.1%",
      "Assumed_Mix_Pct_T3": "10.0%",
      "Weighted_COGS_Contrib_Pct": "1.41%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + bao bì/đá/RO (3,2k)"
    },
    {
      "Row_ID": "5",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Latte (sữa tươi Meiji)",
      "Gross_Price_VND": "70000",
      "Net_Price_VND": "62222",
      "COGS_VND": "17200",
      "COGS_Pct": "27.6%",
      "Assumed_Mix_Pct_T3": "10.0%",
      "Weighted_COGS_Contrib_Pct": "2.76%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + 180ml Meiji (9,7k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "6",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Latte oat milk (Oatside)",
      "Gross_Price_VND": "70000",
      "Net_Price_VND": "62222",
      "COGS_VND": "13700",
      "COGS_Pct": "22.0%",
      "Assumed_Mix_Pct_T3": "8.0%",
      "Weighted_COGS_Contrib_Pct": "1.76%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + 180ml Oatside (6,2k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "7",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Cappuccino (TB sữa/Oat)",
      "Gross_Price_VND": "70000",
      "Net_Price_VND": "62222",
      "COGS_VND": "15800",
      "COGS_Pct": "25.4%",
      "Assumed_Mix_Pct_T3": "4.0%",
      "Weighted_COGS_Contrib_Pct": "1.02%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + 150ml sữa TB (8,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "8",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Cara-melting (TB sữa/Oat)",
      "Gross_Price_VND": "70000",
      "Net_Price_VND": "62222",
      "COGS_VND": "17300",
      "COGS_Pct": "27.8%",
      "Assumed_Mix_Pct_T3": "4.0%",
      "Weighted_COGS_Contrib_Pct": "1.11%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + sữa TB (8,3k) + caramel (1,5k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "9",
      "Category": "Cà phê máy",
      "Item_Name_Menu": "Espresso tonic",
      "Gross_Price_VND": "75000",
      "Net_Price_VND": "66667",
      "COGS_VND": "14500",
      "COGS_Pct": "21.8%",
      "Assumed_Mix_Pct_T3": "2.0%",
      "Weighted_COGS_Contrib_Pct": "0.44%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "19g Arabica (4,3k) + tonic (7,0k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "10",
      "Category": "Cà phê sáng tạo",
      "Item_Name_Menu": "Nitro coldbrew",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "9500",
      "COGS_Pct": "17.8%",
      "Assumed_Mix_Pct_T3": "4.0%",
      "Weighted_COGS_Contrib_Pct": "0.71%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cold brew (5,5k) + khí N2 (0,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "11",
      "Category": "Cà phê sáng tạo",
      "Item_Name_Menu": "Coldbrew dark purple",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "20000",
      "COGS_Pct": "28.1%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.42%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cold brew (5,5k) + mứt/trái cây (11,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "12",
      "Category": "Cà phê sáng tạo",
      "Item_Name_Menu": "Coldbrew citrus punch",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "20000",
      "COGS_Pct": "28.1%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.42%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cold brew (5,5k) + cam/chanh/syrup (11,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "13",
      "Category": "Cà phê sáng tạo",
      "Item_Name_Menu": "Coldbrew coconut blossom",
      "Gross_Price_VND": "85000",
      "Net_Price_VND": "75556",
      "COGS_VND": "22500",
      "COGS_Pct": "29.8%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.45%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cold brew (5,5k) + nước dừa/mật hoa (13,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "14",
      "Category": "Cà phê sáng tạo",
      "Item_Name_Menu": "Coldbrew golden berry",
      "Gross_Price_VND": "85000",
      "Net_Price_VND": "75556",
      "COGS_VND": "22500",
      "COGS_Pct": "29.8%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.45%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cold brew (5,5k) + tầm bóp/trái cây (13,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "15",
      "Category": "Melon Collection",
      "Item_Name_Menu": "Melon matcha latte",
      "Gross_Price_VND": "85000",
      "Net_Price_VND": "75556",
      "COGS_VND": "22000",
      "COGS_Pct": "29.1%",
      "Assumed_Mix_Pct_T3": "2.0%",
      "Weighted_COGS_Contrib_Pct": "0.58%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Matcha 5g (5,3k) + dưa lưới/sữa (13,5k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "16",
      "Category": "Specialty Chocolate",
      "Item_Name_Menu": "Specialty Chocolate (Cold)",
      "Gross_Price_VND": "85000",
      "Net_Price_VND": "75556",
      "COGS_VND": "23500",
      "COGS_Pct": "31.1%",
      "Assumed_Mix_Pct_T3": "2.0%",
      "Weighted_COGS_Contrib_Pct": "0.62%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cacao đặc sản (12,0k) + sữa TB (8,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "17",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Pink guava nitro oolong tea",
      "Gross_Price_VND": "65000",
      "Net_Price_VND": "57778",
      "COGS_VND": "15500",
      "COGS_Pct": "26.8%",
      "Assumed_Mix_Pct_T3": "2.5%",
      "Weighted_COGS_Contrib_Pct": "0.67%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Trà Oolong (2,5k) + puree ổi hồng (9,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "18",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Mango nitro oolong tea",
      "Gross_Price_VND": "65000",
      "Net_Price_VND": "57778",
      "COGS_VND": "15500",
      "COGS_Pct": "26.8%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.40%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Trà Oolong (2,5k) + puree xoài (9,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "19",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Matcha latte (sữa tươi Meiji)",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "18200",
      "COGS_Pct": "25.6%",
      "Assumed_Mix_Pct_T3": "5.0%",
      "Weighted_COGS_Contrib_Pct": "1.28%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Matcha 5g (5,3k) + 180ml Meiji (9,7k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "20",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Matcha latte oat milk (Oatside)",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "14700",
      "COGS_Pct": "20.7%",
      "Assumed_Mix_Pct_T3": "2.5%",
      "Weighted_COGS_Contrib_Pct": "0.52%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Matcha 5g (5,3k) + 180ml Oatside (6,2k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "21",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Houjicha latte oat milk (Oatside)",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "14700",
      "COGS_Pct": "20.7%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.31%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Houjicha 5g (5,3k) + 180ml Oatside (6,2k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "22",
      "Category": "Trà - Sữa",
      "Item_Name_Menu": "Genmaicha latte (TB sữa/Oat)",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "16800",
      "COGS_Pct": "23.6%",
      "Assumed_Mix_Pct_T3": "2.0%",
      "Weighted_COGS_Contrib_Pct": "0.47%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Genmaicha 5g (5,3k) + sữa TB (8,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "23",
      "Category": "Thức uống trái cây",
      "Item_Name_Menu": "Homemade ginger ale",
      "Gross_Price_VND": "55000",
      "Net_Price_VND": "48889",
      "COGS_VND": "12500",
      "COGS_Pct": "25.6%",
      "Assumed_Mix_Pct_T3": "1.0%",
      "Weighted_COGS_Contrib_Pct": "0.26%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Cốt gừng/soda (9,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "24",
      "Category": "Thức uống trái cây",
      "Item_Name_Menu": "Minty Watermelon Juice",
      "Gross_Price_VND": "55000",
      "Net_Price_VND": "48889",
      "COGS_VND": "12500",
      "COGS_Pct": "25.6%",
      "Assumed_Mix_Pct_T3": "1.0%",
      "Weighted_COGS_Contrib_Pct": "0.26%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Dưa hấu/bạc hà (9,3k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "25",
      "Category": "Thức uống trái cây",
      "Item_Name_Menu": "Golden berry",
      "Gross_Price_VND": "80000",
      "Net_Price_VND": "71111",
      "COGS_VND": "21000",
      "COGS_Pct": "29.5%",
      "Assumed_Mix_Pct_T3": "1.0%",
      "Weighted_COGS_Contrib_Pct": "0.30%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Tầm bóp/trái cây (17,8k) + bao bì (3,2k)"
    },
    {
      "Row_ID": "26",
      "Category": "Bánh ngọt",
      "Item_Name_Menu": "Sausage Puff",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "24000",
      "COGS_Pct": "45.0%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.68%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Bánh sỉ+hủy 10-12% (22,5k) + túi giấy (1,5k)"
    },
    {
      "Row_ID": "27",
      "Category": "Bánh ngọt",
      "Item_Name_Menu": "Lemon Cream Cruffin",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "24000",
      "COGS_Pct": "45.0%",
      "Assumed_Mix_Pct_T3": "1.5%",
      "Weighted_COGS_Contrib_Pct": "0.68%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Bánh sỉ+hủy 10-12% (22,5k) + túi giấy (1,5k)"
    },
    {
      "Row_ID": "28",
      "Category": "Bánh ngọt",
      "Item_Name_Menu": "Chocolate suisse",
      "Gross_Price_VND": "60000",
      "Net_Price_VND": "53333",
      "COGS_VND": "24000",
      "COGS_Pct": "45.0%",
      "Assumed_Mix_Pct_T3": "1.0%",
      "Weighted_COGS_Contrib_Pct": "0.45%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Bánh sỉ+hủy 10-12% (22,5k) + túi giấy (1,5k)"
    },
    {
      "Row_ID": "29",
      "Category": "Bánh ngọt",
      "Item_Name_Menu": "Daily croissant",
      "Gross_Price_VND": "65000",
      "Net_Price_VND": "57778",
      "COGS_VND": "24500",
      "COGS_Pct": "42.4%",
      "Assumed_Mix_Pct_T3": "4.0%",
      "Weighted_COGS_Contrib_Pct": "1.70%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Croissant sỉ+hủy 10-12% (23,0k) + túi giấy (1,5k)"
    },
    {
      "Row_ID": "30",
      "Category": "Bánh ngọt",
      "Item_Name_Menu": "Pain aux raisins",
      "Gross_Price_VND": "70000",
      "Net_Price_VND": "62222",
      "COGS_VND": "26000",
      "COGS_Pct": "41.8%",
      "Assumed_Mix_Pct_T3": "2.0%",
      "Weighted_COGS_Contrib_Pct": "0.84%",
      "Price_Tier": "T1(đồng giá)",
      "Recipe_Notes_T2": "Bánh nho sỉ+hủy 10-12% (24,5k) + túi giấy (1,5k)"
    },
    {
      "Row_ID": "THEO",
      "Category": "Summary",
      "Item_Name_Menu": "COGS Lý thuyết (Theoretical COGS)",
      "Gross_Price_VND": "66650",
      "Net_Price_VND": "59244",
      "COGS_VND": "",
      "COGS_Pct": "",
      "Assumed_Mix_Pct_T3": "100,0%",
      "Weighted_COGS_Contrib_Pct": "24.72%",
      "Price_Tier": "Derived",
      "Recipe_Notes_T2": "Cộng làm tròn=24,75%, chính xác=24,72%"
    },
    {
      "Row_ID": "WASTE",
      "Category": "Summary",
      "Item_Name_Menu": "Hao hụt vận hành (xả cối, sữa hết hạn, hủy món, ca NV)",
      "Gross_Price_VND": "",
      "Net_Price_VND": "",
      "COGS_VND": "",
      "COGS_Pct": "",
      "Assumed_Mix_Pct_T3": "",
      "Weighted_COGS_Contrib_Pct": "3,94%",
      "Price_Tier": "T2+T3",
      "Recipe_Notes_T2": "Theo chuẩn case study Every Half"
    },
    {
      "Row_ID": "ACTUAL",
      "Category": "Summary",
      "Item_Name_Menu": "Actual COGS % (Cơ sở)",
      "Gross_Price_VND": "",
      "Net_Price_VND": "",
      "COGS_VND": "",
      "COGS_Pct": "",
      "Assumed_Mix_Pct_T3": "",
      "Weighted_COGS_Contrib_Pct": "28.66%",
      "Price_Tier": "Derived",
      "Recipe_Notes_T2": "Dùng tính điểm hòa vốn"
    }
  ]
};

const MODEL = {
  fixedCash: 196.37,     // Rent 110.24 + Labor 69.19 + Fixed OpEx 19.25 (ex-VAT, ~196.4 tr)
  da: 29.8,              // 1,431.0 / 48 months
  fixedTotal: 228.47,    // fixedCash + da
  capexTotal: 1431.0,
  cogsPct: 0.2866,
  varOpexPct: 0.0556,
  varTotalPct: 0.3422,
  cmPct: 0.6578
};

const fmtVnd = (n, dec = 1) => Number(n).toLocaleString('vi-VN', {
  minimumFractionDigits: dec,
  maximumFractionDigits: dec
});
const fmtInt = (n) => Math.round(Number(n)).toLocaleString('vi-VN');

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ---------------- Reading Progress ---------------- */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
  if (progressBar) progressBar.style.width = `${pct}%`;
}, { passive: true });

/* ---------------- Act 2: Interactive Floor Plan (4 Zones) ---------------- */
const ZONES = {
  espresso: {
    title: 'Quầy máy pha chính',
    body: '<strong>1 x La Marzocco 2G</strong> đen nhám, <strong>2 x Anfim Milano</strong>, <strong>1 x máy xay đơn liều</strong> và <strong>tủ bánh kính 1,2 m</strong> (giá thẻ quầy từ 45k đến 75k). Cụm thiết bị này chiếm phần lớn trong 714,9 tr nhóm thiết bị.'
  },
  taps: {
    title: 'Hệ 4 vòi Nitro và phòng kho phụ',
    body: '<strong>4 vòi Cold Brew / Nitro</strong> inox kèm 4 màn hình xanh hiển thị vị hạt, bên dưới là tủ kegerator và bình N2. Phía sau rèm <strong>STAFF ONLY</strong> là <strong>máy làm đá công nghiệp</strong>, tủ đồ nhân viên và bẫy mỡ thoát nước.'
  },
  seating: {
    title: 'Dãy bàn ghế ~24 chỗ ngồi',
    body: 'Bố cục chữ nhật dài hẹp (~5,0 đến 5,8 m x ~11 đến 14 m). Một bên tường ốp gỗ đặt dãy bàn tròn ghế cong khung kim loại và ghế băng cuối phòng, khớp nhận xét <strong>~24 chỗ ngồi</strong> trên Google Maps.'
  },
  staff: {
    title: 'Nhịp ca 07:00 đến 18:00',
    body: 'Ảnh giờ đông ghi nhận <strong>5 đến 6 nhân sự</strong> cùng làm (giao ca + cao điểm trưa), còn ảnh giờ thường chỉ <strong>1 đến 3 người</strong>. Định biên Cơ sở: 1 SM + 1 Sup + 2 FT + 400h PT = <strong>69,19 tr/tháng</strong> (1.232 giờ).'
  }
};


function dsColor(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}
function getChartPalette() {
  return {
    bg: dsColor('--bg', 'transparent'),
    surface: dsColor('--surface', 'currentColor'),
    tint: dsColor('--surface-tint', 'transparent'),
    border: dsColor('--border-subtle', 'currentColor'),
    borderStrong: dsColor('--border-strong', 'currentColor'),
    ink: dsColor('--ink', 'currentColor'),
    inkSoft: dsColor('--ink-soft', 'currentColor'),
    inkMuted: dsColor('--ink-muted', 'currentColor'),
    accent: dsColor('--c-brand-accent', 'currentColor'),
    accentTint: dsColor('--c-brand-tint', 'transparent'),
    accentPill: dsColor('--c-brand-pill', 'transparent'),
    accentBorder: dsColor('--c-brand-border', 'currentColor'),
    paper: dsColor('--paper-card', 'transparent'),
    paperBorder: dsColor('--paper-border', 'currentColor'),
    cogs: dsColor('--c-data-cogs', 'currentColor'),
    labor: dsColor('--c-data-labor', 'currentColor'),
    rent: dsColor('--c-data-rent', 'currentColor'),
    opex: dsColor('--c-data-opex', 'currentColor'),
    da: dsColor('--c-data-da', 'currentColor'),
    hq: dsColor('--c-data-hq', 'currentColor'),
    ebit: dsColor('--c-data-ebit', 'currentColor'),
    warn: dsColor('--c-data-warn', 'currentColor'),
    pulse: dsColor('--c-data-pulse', 'currentColor'),
  };
}

function renderFloorPlan(activeZone = 'espresso') {
  const wrap = document.getElementById('floorPlanWrap');
  const box = document.getElementById('zoneDetailBox');
  if (!wrap || !box) return;
  const C = getChartPalette();
  const hi = (z) => z === activeZone;
  wrap.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 600 274" role="img" aria-label="Sơ đồ mặt bằng ước lượng Every Half mPlaza Unit 10C">
      <rect x="20" y="20" width="560" height="220" rx="10" fill="${C.bg}" stroke="${C.borderStrong}" stroke-width="1.5"/>
      <rect x="20" y="138" width="12" height="68" fill="${C.accentTint}" stroke="${C.accent}" stroke-width="1.2"/>
      <text class="svg-lbl" x="12" y="176" fill="${C.accent}" transform="rotate(-90 12 176)" text-anchor="middle">EXIT</text>

      <rect x="52" y="38" width="248" height="84" rx="6"
        fill="${hi('espresso') ? C.accentPill : C.tint}"
        stroke="${hi('espresso') ? C.accent : C.borderStrong}"
        stroke-width="${hi('espresso') ? '2.5' : '1.2'}"/>
      <text class="svg-lbl--strong" x="176" y="72" text-anchor="middle" fill="${hi('espresso') ? C.accent : C.inkSoft}">Quầy Bar Mở (Inox)</text>
      <text class="svg-lbl" x="176" y="92" text-anchor="middle" fill="${C.inkMuted}">La Marzocco · 2 Anfim · Tủ bánh</text>

      <rect x="308" y="38" width="150" height="84" rx="6"
        fill="${hi('taps') ? C.accentPill : C.tint}"
        stroke="${hi('taps') ? C.accent : C.borderStrong}"
        stroke-width="${hi('taps') ? '2.5' : '1.2'}"/>
      <text class="svg-lbl--strong" x="383" y="72" text-anchor="middle" fill="${hi('taps') ? C.accent : C.inkSoft}">4 Vòi Nitro Tap</text>
      <text class="svg-lbl" x="383" y="92" text-anchor="middle" fill="${C.inkMuted}">Pour-over · Kegerator</text>

      <rect x="466" y="38" width="96" height="84" rx="6"
        fill="${hi('taps') ? C.accentTint : C.tint}"
        stroke="${hi('taps') ? C.accent : C.borderStrong}"
        stroke-width="${hi('taps') ? '2.2' : '1.2'}" stroke-dasharray="4 3"/>
      <text class="svg-lbl--strong" x="514" y="74" text-anchor="middle" fill="${hi('taps') ? C.accent : C.inkSoft}">STAFF</text>
      <text class="svg-lbl" x="514" y="92" text-anchor="middle" fill="${C.inkMuted}">Máy đá · Kho</text>

      <rect x="52" y="128" width="406" height="24" rx="4"
        fill="${hi('staff') ? C.accentTint : 'transparent'}"
        stroke="${hi('staff') ? C.accent : 'transparent'}"
        stroke-width="1.5" stroke-dasharray="4 3"/>
      ${[110, 175, 240, 320, 395].map((x, idx) => `<circle cx="${x}" cy="140" r="${hi('staff') ? '7' : '5'}" fill="${hi('staff') ? (idx < 3 ? C.accent : C.cogs) : C.borderStrong}" opacity="${hi('staff') ? '0.92' : '0.55'}"/>`).join('')}
      <text class="svg-lbl" x="255" y="166" text-anchor="middle" fill="${hi('staff') ? C.accent : C.inkMuted}">${hi('staff') ? 'Xanh đậm: 3 nhân sự ca thường · Cam: +2..3 giờ đông' : 'Lối phục vụ & khách xếp hàng'}</text>

      <rect x="52" y="172" width="510" height="54" rx="6"
        fill="${hi('seating') ? C.accentPill : C.tint}"
        stroke="${hi('seating') ? C.accent : C.borderStrong}"
        stroke-width="${hi('seating') ? '2.5' : '1.2'}"/>
      ${[95, 165, 235, 305, 375].map(x => `<circle cx="${x}" cy="199" r="11" fill="${C.paper}" stroke="${C.paperBorder}" stroke-width="1"/>`).join('')}
      <rect x="420" y="182" width="130" height="34" rx="5" fill="${C.surface}" stroke="${C.borderStrong}" stroke-width="1"/>
      <text class="svg-lbl--strong" x="485" y="203" text-anchor="middle" fill="${C.ink}">Ghế băng cuối</text>
      <text class="svg-lbl" x="300" y="262" text-anchor="middle" fill="${C.inkMuted}">~11–14 m sâu · ~5,0–5,8 m ngang · Cơ sở ~70 m² (~24 chỗ ngồi)</text>
    </svg>`;
  const z = ZONES[activeZone];
  box.innerHTML = `<strong>${z.title}:</strong> ${z.body}`;
}

/* ---------------- Act 3: Stacked Cost Comparison SVG ---------------- */
const LEVERS = {
  oat: '<strong>Nghịch lý Oat Milk miễn phí:</strong> Sữa yến mạch Oatside (~6.200đ/180 ml) rẻ hơn sữa tươi Meiji (~9.700đ/180 ml) khoảng <strong>3.500đ/ly</strong>. Nhờ vậy Latte đổi Oat Milk có COGS chỉ <strong>22,0%</strong> thay vì 27,6%, Matcha Latte còn <strong>20,7%</strong> thay vì 25,6%.',
  evn: '<strong>Đóng cửa 18:00 né giờ điện cao điểm:</strong> Theo biểu EVN từ 01/11/2026, giờ cao điểm 17:30 đến 22:30 giá <strong>5.313đ/kWh</strong> (cao hơn 72% so với 3.089đ giờ bình thường). Quán chỉ tốn trung bình ~3.177đ/kWh ban ngày.',
  app: '<strong>Sức ép phí ứng dụng giao hàng:</strong> Tại điểm hòa vốn 347,3 tr (80% quầy / 20% ứng dụng), hoa hồng 24% tốn <strong>16,5 tr/tháng</strong>. Sau khi phân bổ đủ định phí, kênh tại quầy lãi +13,22 tr còn kênh giao hàng lỗ -13,22 tr.'
};

function renderCostStack(activeLever = 'oat') {
  const wrap = document.getElementById('costStackWrap');
  const box = document.getElementById('leverDetailBox');
  if (!wrap || !box) return;

  const scenarios = [
    { label: 'Hòa vốn (121 bill)', ns: 347.3 },
    { label: 'Mốc cũ (128 bill)', ns: 370.0 },
    { label: 'Đạt 15% (156 bill)', ns: 449.9 }
  ];
  const maxVal = 460;
  const barW = 420;
  const startX = 148;
  const C = getChartPalette();
  const segs = (ns) => {
    const cogs = ns * MODEL.cogsPct;
    const varOp = ns * MODEL.varOpexPct;
    const fixedOp = 19.25;
    const labor = 69.19;
    const rent = 110.24;
    const da = 29.8;
    const ebit = Math.max(0, ns - cogs - varOp - fixedOp - labor - rent - da);
    return [
      { k: 'COGS', v: cogs, c: C.cogs, dim: activeLever === 'oat' ? 1 : 0.78 },
      { k: 'Biến OpEx', v: varOp, c: C.pulse, dim: activeLever === 'app' ? 1 : 0.72 },
      { k: 'Định OpEx', v: fixedOp, c: C.opex, dim: activeLever === 'evn' ? 1 : 0.72 },
      { k: 'Lương', v: labor, c: C.labor, dim: 0.85 },
      { k: 'Thuê+CAM', v: rent, c: C.rent, dim: 0.92 },
      { k: 'D&A', v: da, c: C.da, dim: 0.85 },
      { k: 'EBIT', v: ebit, c: C.ebit, dim: 1 }
    ];
  };

  const barsSvg = scenarios.map((sc, i) => {
    const y = 34 + i * 62;
    let x = startX;
    const rects = segs(sc.ns).map(s => {
      const w = Math.max(0, (s.v / maxVal) * barW);
      const r = `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="30" fill="${s.c}" opacity="${s.dim}"><title>${s.k}: ${fmtVnd(s.v)} tr</title></rect>`;
      x += w;
      return r;
    }).join('');
    const ebitVal = sc.ns * MODEL.cmPct - MODEL.fixedTotal;
    const rawPct = (ebitVal / sc.ns) * 100;
    const ebitPct = Math.abs(rawPct) < 0.05 ? 0 : rawPct;
    return `
      <text class="svg-lbl--strong" x="8" y="${y + 12}" fill="${C.ink}">${sc.label}</text>
      <text class="svg-lbl" x="8" y="${y + 28}" fill="${C.inkMuted}">${fmtVnd(sc.ns)} tr · ${fmtVnd(ebitPct)}%</text>
      ${rects}
    `;
  }).join('');

  const legend = [
    ['COGS', C.cogs, 8],
    ['Biến', C.pulse, 74],
    ['OpEx', C.opex, 134],
    ['Lương', C.labor, 200],
    ['Thuê+CAM', C.rent, 272],
    ['D&A', C.da, 374],
    ['EBIT', C.ebit, 434]
  ].map(([lbl, c, lx]) => {
    return `<rect x="${lx}" y="225" width="10" height="10" rx="2" fill="${c}"/><text class="svg-lbl" x="${lx + 14}" y="235" fill="${C.inkSoft}">${lbl}</text>`;
  }).join('');

  wrap.innerHTML = `<svg class="svg-chart" viewBox="0 0 600 250" role="img" aria-label="Cơ cấu chi phí và lợi nhuận tại ba mốc doanh thu">${barsSvg}${legend}</svg>`;
  box.innerHTML = LEVERS[activeLever];
}

/* ---------------- Act 4: Break-Even Simulator ---------------- */
function updateSimulator() {
  const slider = document.getElementById('billSlider');
  const daysSel = document.getElementById('daysSelect');
  const aovSel = document.getElementById('aovSelect');
  const valOut = document.getElementById('billSliderVal');
  const readout = document.getElementById('simReadout');
  const wrap = document.getElementById('breakevenWrap');
  if (!slider || !daysSel || !aovSel || !readout || !wrap) return;

  const bills = Number(slider.value);
  const days = Number(daysSel.value);
  const aov = Number(aovSel.value);
  if (valOut) valOut.textContent = bills;
  if (window.DSUI && window.DSUI.syncSliders) window.DSUI.syncSliders();

  const netSales = (bills * days * aov) / 1e6;
  const ebitda = netSales * MODEL.cmPct - MODEL.fixedCash;
  const ebit = ebitda - MODEL.da;
  const ebitPct = netSales > 0 ? (ebit / netSales) * 100 : 0;
  const payback = ebitda > 0 ? `${fmtVnd(MODEL.capexTotal / ebitda)} th` : 'Âm';
  const beBills = Math.round((MODEL.fixedTotal / MODEL.cmPct) * 1e6 / (days * aov));
  const target15Bills = Math.round((MODEL.fixedTotal / (MODEL.cmPct - 0.15)) * 1e6 / (days * aov));

  readout.innerHTML = `
    <div class="sim-pill"><div class="sim-pill__k">Doanh thu thuần</div><div class="sim-pill__v">${fmtVnd(netSales)} tr</div></div>
    <div class="sim-pill"><div class="sim-pill__k">Store EBITDA</div><div class="sim-pill__v ${ebitda >= 0 ? 'sim-pill__v--pos' : 'sim-pill__v--neg'}">${ebitda >= 0 ? '+' : ''}${fmtVnd(ebitda)} tr</div></div>
    <div class="sim-pill"><div class="sim-pill__k">Store EBIT</div><div class="sim-pill__v ${ebit >= 0 ? 'sim-pill__v--pos' : 'sim-pill__v--neg'}">${ebit >= 0 ? '+' : ''}${fmtVnd(ebit)} (${fmtVnd(ebitPct)}%)</div></div>
    <div class="sim-pill"><div class="sim-pill__k">Payback CapEx</div><div class="sim-pill__v">${payback}</div></div>
  `;

  // Line chart: x = 80..200 bills/day, y = -100..+160 M VND Store EBIT
  const W = 580, H = 205, pL = 48, pR = 24, pT = 18, pB = 34;
  const xMin = 80, xMax = 200;
  const yOf = (val) => {
    const clamped = Math.max(-100, Math.min(180, val));
    return pT + ((180 - clamped) / 280) * (H - pT - pB);
  };
  const xOf = (b) => pL + ((b - xMin) / (xMax - xMin)) * (W - pL - pR);

  const ebitAt = (b) => ((b * days * aov) / 1e6) * MODEL.cmPct - MODEL.fixedTotal;
  const y0 = yOf(0);
  const p1y = yOf(ebitAt(80)), p2y = yOf(ebitAt(200));
  const curX = xOf(bills), curY = yOf(ebit);
  const beX = beBills >= 80 && beBills <= 200 ? xOf(beBills) : null;
  const t15X = target15Bills >= 80 && target15Bills <= 200 ? xOf(target15Bills) : null;

  const C = getChartPalette();
  wrap.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ đường lợi nhuận Store EBIT theo số hóa đơn mỗi ngày">
      <line x1="${pL}" y1="${y0.toFixed(1)}" x2="${W - pR}" y2="${y0.toFixed(1)}" stroke="${C.borderStrong}" stroke-dasharray="4 3" stroke-width="1"/>
      <text class="svg-lbl" x="${pL - 6}" y="${(y0 + 4).toFixed(1)}" text-anchor="end" fill="${C.inkMuted}">0 tr</text>
      <text class="svg-lbl" x="${pL - 6}" y="${(yOf(100) + 4).toFixed(1)}" text-anchor="end" fill="${C.inkMuted}">+100</text>
      <text class="svg-lbl" x="${pL - 6}" y="${(yOf(-50) + 4).toFixed(1)}" text-anchor="end" fill="${C.inkMuted}">-50</text>

      <line x1="${xOf(80).toFixed(1)}" y1="${p1y.toFixed(1)}" x2="${xOf(200).toFixed(1)}" y2="${p2y.toFixed(1)}" stroke="${C.accent}" stroke-width="2.5"/>

      ${beX !== null ? `<line x1="${beX.toFixed(1)}" y1="${pT}" x2="${beX.toFixed(1)}" y2="${H - pB}" stroke="${C.rent}" stroke-dasharray="3 3" stroke-width="1.2"/>
      <text class="svg-lbl--strong" x="${beX.toFixed(1)}" y="${pT + 10}" text-anchor="middle" fill="${C.rent}" paint-order="stroke" stroke="${C.surface}" stroke-width="3">EBIT=0: ${beBills}b</text>` : ''}

      ${t15X !== null ? `<line x1="${t15X.toFixed(1)}" y1="${pT}" x2="${t15X.toFixed(1)}" y2="${H - pB}" stroke="${C.labor}" stroke-dasharray="3 3" stroke-width="1.2"/>
      <text class="svg-lbl--strong" x="${t15X.toFixed(1)}" y="${pT + 10}" text-anchor="middle" fill="${C.labor}" paint-order="stroke" stroke="${C.surface}" stroke-width="3">15%: ${target15Bills}b</text>` : ''}

      <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="6" fill="${ebit >= 0 ? C.accent : C.rent}" stroke="${C.surface}" stroke-width="2"/>

      <line x1="${pL}" y1="${H - pB}" x2="${W - pR}" y2="${H - pB}" stroke="${C.borderStrong}" stroke-width="1"/>
      ${[80, 100, 120, 140, 160, 180, 200].map(b => `<text class="svg-lbl" x="${xOf(b).toFixed(1)}" y="${H - pB + 16}" text-anchor="middle" fill="${C.inkMuted}">${b}</text>`).join('')}
      <text class="svg-lbl" x="${(W + pL - pR) / 2}" y="${H - 3}" text-anchor="middle" fill="${C.inkSoft}">Số hóa đơn / ngày (${days} ngày/tháng · Net AOV ${fmtInt(aov)}đ)</text>
    </svg>`;
}

/* ---------------- Render All 5 Full Detailed Base-Only Tables ---------------- */
function renderAllTables() {
  const mount = document.getElementById('allTablesMount');
  if (!mount) return;

  // Table 1: CapEx & D&A (43 rows + subtotals + deposit + D&A)
  const capexBody = MPLAZA_DATA.capex.map(r => {
    const isSub = ['Subtotal', 'Contingency', 'Balance_Sheet_Only', 'Monthly_DA'].includes(r.Section);
    const isTot = ['Total_CapEx', 'Cash_Outlay'].includes(r.Section);
    const cls = isTot ? 'is-total' : (isSub ? 'is-sub' : '');
    return `<tr class="${cls}">
      <td>${escapeHtml(r.Row_ID)}</td>
      <td>${escapeHtml(r.Section === 'Subtotal' ? 'Tổng phụ' : r.Section === 'Total_CapEx' ? 'Tổng' : r.Section)}</td>
      <td>${escapeHtml(r.Item_VI)}</td>
      <td class="num">${fmtVnd(r.Base_70m2_M_VND, 1)}</td>
      <td>${escapeHtml(r.Notes)}</td>
    </tr>`;
  }).join('');

  // Table 2: Rent + CAM
  const rentBody = MPLAZA_DATA.rent.map(r => {
    const isTot = ['RENT_EX', 'RENT_IN'].includes(r.Row_ID);
    return `<tr class="${isTot ? 'is-total' : ''}">
      <td>${escapeHtml(r.Row_ID)}</td>
      <td>${escapeHtml(r.Line_Item_VI)}</td>
      <td class="num">${escapeHtml(r.Unit_Rate)}</td>
      <td class="num">${escapeHtml(r.Area_m2)} m²</td>
      <td class="num">${fmtVnd(r.Monthly_M_VND, 2)}</td>
      <td>${escapeHtml(r.P_L_Treatment || r['P&L_Treatment'])}</td>
    </tr>`;
  }).join('');

  // Table 3: Labor (7 positions + total)
  const laborBody = MPLAZA_DATA.labor.map(r => {
    const isTot = r.Row_ID === 'BASE_TOTAL';
    return `<tr class="${isTot ? 'is-total' : ''}">
      <td>${escapeHtml(r.Row_ID)}</td>
      <td>${escapeHtml(r.Position_VI)}</td>
      <td class="num">${r.Hours_Per_Month ? fmtInt(r.Hours_Per_Month) : ''}</td>
      <td class="num">${fmtVnd(r.Gross_M_VND, 2)}</td>
      <td class="num">${fmtVnd(r.Employer_SI_21_5pct_M_VND, 2)}</td>
      <td class="num">${fmtVnd(r.Accrual_13th_8_33pct_M_VND, 2)}</td>
      <td class="num">${fmtVnd(r.Loaded_Total_M_VND, 2)}</td>
    </tr>`;
  }).join('');

  // Table 4: OpEx (Electricity 8 + Fixed 19 + Variable 3)
  const opexBody = MPLAZA_DATA.opex.map(r => {
    const isSub = ['Electricity_Subtotal'].includes(r.Section);
    const isTot = ['Fixed_OpEx_Total', 'Variable_OpEx_Total'].includes(r.Section);
    const unitLabel = r.Unit === 'Pct_Net_Sales' ? `${fmtVnd(r.Base_Value, 2)}%` : `${fmtVnd(r.Base_Value, 2)} tr`;
    const cls = isTot ? 'is-total' : (isSub ? 'is-sub' : '');
    return `<tr class="${cls}">
      <td>${escapeHtml(r.Row_ID)}</td>
      <td>${escapeHtml(r.Item_VI)}</td>
      <td>${escapeHtml(r.Driver_Basis)}</td>
      <td class="num">${unitLabel}</td>
      <td>${escapeHtml(r.Notes)}</td>
    </tr>`;
  }).join('');

  // Table 5: COGS Menu (30 rows + summary)
  const cogsBody = MPLAZA_DATA.cogs.map(r => {
    const isSub = ['THEO', 'WASTE'].includes(r.Row_ID);
    const isTot = r.Row_ID === 'ACTUAL';
    const cls = isTot ? 'is-total' : (isSub ? 'is-sub' : '');
    return `<tr class="${cls}">
      <td>${escapeHtml(r.Row_ID)}</td>
      <td>${escapeHtml(r.Category)}</td>
      <td>${escapeHtml(r.Item_Name_Menu)}</td>
      <td class="num">${r.Gross_Price_VND ? fmtInt(r.Gross_Price_VND) : ''}</td>
      <td class="num">${r.Net_Price_VND ? fmtInt(r.Net_Price_VND) : ''}</td>
      <td class="num">${r.COGS_VND ? fmtInt(r.COGS_VND) : ''}</td>
      <td class="num">${escapeHtml(r.COGS_Pct)}</td>
      <td class="num">${escapeHtml(r.Assumed_Mix_Pct_T3)}</td>
      <td class="num">${escapeHtml(r.Weighted_COGS_Contrib_Pct)}</td>
    </tr>`;
  }).join('');

  mount.innerHTML = `
    <article class="data-table-card" id="tbl-capex">
      <div class="data-table-card__sticky">
        <div class="data-table-card__head">
          <h3>Bảng 1: Dự toán CapEx 43 hạng mục và khấu hao tháng (chỉ mức Cơ sở 70 m²)</h3>
          <span class="data-table-card__meta">Tổng CapEx: 1.431,0 tr · D&amp;A: 29,8 tr/tháng (48 tháng)</span>
        </div>
        <div class="fin-head-mirror" aria-hidden="true"></div>
      </div>
      <div class="table-scroll">
        <table class="fin-table">
          <thead><tr><th>#</th><th>Nhóm</th><th>Hạng mục (1 item = 1 dòng)</th><th class="num">Cơ sở (Tr)</th><th>Ghi chú</th></tr></thead>
          <tbody>${capexBody}</tbody>
        </table>
      </div>
    </article>

    <article class="data-table-card" id="tbl-rent">
      <div class="data-table-card__sticky">
        <div class="data-table-card__head">
          <h3>Bảng 2: Chi phí mặt bằng khối đế mPlaza Saigon (Rent và CAM cho 70 m²)</h3>
          <span class="data-table-card__meta">P&amp;L chưa VAT: 110,24 tr · Dòng tiền gồm VAT: 121,26 tr</span>
        </div>
        <div class="fin-head-mirror" aria-hidden="true"></div>
      </div>
      <div class="table-scroll">
        <table class="fin-table">
          <thead><tr><th>#</th><th>Khoản mục</th><th class="num">Đơn giá</th><th class="num">Diện tích</th><th class="num">Tr/tháng</th><th>Hạch toán</th></tr></thead>
          <tbody>${rentBody}</tbody>
        </table>
      </div>
    </article>

    <article class="data-table-card" id="tbl-labor">
      <div class="data-table-card__sticky">
        <div class="data-table-card__head">
          <h3>Bảng 3: Quỹ lương đầy đủ Total Loaded Labor (7 vị trí, khung 07:00 đến 18:00)</h3>
          <span class="data-table-card__meta">1.232 giờ/tháng · Tổng Loaded: 69,19 tr/tháng</span>
        </div>
        <div class="fin-head-mirror" aria-hidden="true"></div>
      </div>
      <div class="table-scroll">
        <table class="fin-table">
          <thead><tr><th>#</th><th>Vị trí và phân ca</th><th class="num">Giờ/tháng</th><th class="num">Gross</th><th class="num">BHXH 21,5%</th><th class="num">T13 8,33%</th><th class="num">Loaded (Tr)</th></tr></thead>
          <tbody>${laborBody}</tbody>
        </table>
      </div>
    </article>

    <article class="data-table-card" id="tbl-opex">
      <div class="data-table-card__sticky">
        <div class="data-table-card__head">
          <h3>Bảng 4: Điện năng thiết bị, Định phí OpEx và Biến phí OpEx (chưa VAT)</h3>
          <span class="data-table-card__meta">Định phí: 19,25 tr/tháng · Biến phí: 5,56% DT thuần</span>
        </div>
        <div class="fin-head-mirror" aria-hidden="true"></div>
      </div>
      <div class="table-scroll">
        <table class="fin-table">
          <thead><tr><th>#</th><th>Khoản mục</th><th>Định mức</th><th class="num">Giá trị Cơ sở</th><th>Ghi chú</th></tr></thead>
          <tbody>${opexBody}</tbody>
        </table>
      </div>
    </article>

    <article class="data-table-card" id="tbl-cogs">
      <div class="data-table-card__sticky">
        <div class="data-table-card__head">
          <h3>Bảng 5: Giá vốn COGS của 30 món theo menu niêm yết đồng giá hiện hành</h3>
          <span class="data-table-card__meta">Lý thuyết: 24,72% + Hao hụt 3,94% = Thực tế 28,66%</span>
        </div>
        <div class="fin-head-mirror" aria-hidden="true"></div>
      </div>
      <div class="table-scroll">
        <table class="fin-table">
          <thead><tr><th>#</th><th>Nhóm</th><th>Tên món</th><th class="num">Gross (đ)</th><th class="num">Net (đ)</th><th class="num">COGS (đ)</th><th class="num">COGS %</th><th class="num">Mix %</th><th class="num">Đóng góp</th></tr></thead>
          <tbody>${cogsBody}</tbody>
        </table>
      </div>
    </article>
  `;
}

/* ---------------- Wire Events & Scroll Observers ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  const tocMenu = document.getElementById('toc-menu');
  const desktopMQ = window.matchMedia('(min-width: 64em)');
  const syncToc = () => { if (tocMenu) desktopMQ.matches ? tocMenu.setAttribute('open', '') : tocMenu.removeAttribute('open'); };
  syncToc();
  desktopMQ.addEventListener('change', syncToc);
  document.querySelectorAll('.chapter-nav__link').forEach((a) => {
    a.addEventListener('click', () => {
      document.querySelectorAll('.chapter-nav__link').forEach((l) => l.classList.remove('is-active'));
      a.classList.add('is-active');
      if (!desktopMQ.matches && tocMenu) tocMenu.removeAttribute('open');
    });
  });
  const progressBar = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0).toFixed(1) + '%';
  }, { passive: true });

  renderFloorPlan('espresso');
  renderCostStack('oat');
  updateSimulator();
  renderAllTables();

  document.querySelectorAll('#act2Scrolly .receipt-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#act2Scrolly .receipt-tab').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderFloorPlan(btn.dataset.zone);
    });
  });

  document.querySelectorAll('.annot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.annot-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCostStack(btn.dataset.lever);
    });
  });

  ['billSlider', 'daysSelect', 'aovSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateSimulator);
      el.addEventListener('change', updateSimulator);
    }
  });

  // Sticky metrics, table-tab offset scrolling, scroll-spy, and synced mobile column header mirrors
  const mastheadEl = document.querySelector('header.masthead');
  const tblNavEl = document.querySelector('#tables .tbl-nav');
  const tblBtns = Array.from(document.querySelectorAll('#tables .tbl-nav .receipt-tab'));
  const tblCards = Array.from(document.querySelectorAll('#tables .data-table-card'));

  const measureStickyOffsets = () => {
    const mH = mastheadEl ? Math.ceil(mastheadEl.getBoundingClientRect().height) : 56;
    const tH = tblNavEl ? Math.ceil(tblNavEl.getBoundingClientRect().height) : 54;
    document.documentElement.style.setProperty('--sticky-masthead-h', `${mH}px`);
    document.documentElement.style.setProperty('--sticky-tblnav-h', `${tH}px`);
    tblCards.forEach((card) => {
      const head = card.querySelector('.data-table-card__head');
      if (head) card.style.setProperty('--card-head-h', `${Math.ceil(head.getBoundingClientRect().height)}px`);
    });
    return { mH, tH };
  };

  // Build mobile-only mirrored column headers so horizontal scroll keeps headers locked
  const mirrorPairs = tblCards.map((card) => {
    const stickyBar = card.querySelector('.data-table-card__sticky');
    const headEl = card.querySelector('.data-table-card__head');
    const mirror = card.querySelector('.fin-head-mirror');
    const scroller = card.querySelector('.table-scroll');
    const table = card.querySelector('table.fin-table');
    const thead = table ? table.querySelector('thead') : null;
    if (mirror && thead && scroller) {
      mirror.innerHTML = `<table class="fin-table">${thead.outerHTML}</table>`;
      scroller.addEventListener('scroll', () => {
        mirror.scrollLeft = scroller.scrollLeft;
      }, { passive: true });
    }
    return { card, stickyBar, headEl, mirror, scroller, table, thead };
  });

  const syncMirrorWidths = () => {
    if (desktopMQ.matches) {
      mirrorPairs.forEach((p) => { if (p.mirror) p.mirror.classList.remove('is-visible'); });
      return;
    }
    mirrorPairs.forEach((p) => {
      if (!p.mirror || !p.table || !p.thead) return;
      const mTable = p.mirror.querySelector('table.fin-table');
      const realThs = Array.from(p.thead.querySelectorAll('th'));
      const mThs = mTable ? Array.from(mTable.querySelectorAll('th')) : [];
      const tableW = Math.ceil(p.table.getBoundingClientRect().width);
      if (mTable && tableW > 0) mTable.style.width = `${tableW}px`;
      realThs.forEach((th, i) => {
        if (mThs[i]) mThs[i].style.width = `${th.getBoundingClientRect().width.toFixed(2)}px`;
      });
      if (p.scroller) p.mirror.scrollLeft = p.scroller.scrollLeft;
    });
  };

  let currentTblId = tblCards[0] ? tblCards[0].id : '';
  const setActiveTblTab = (id) => {
    if (!id || id === currentTblId) return;
    currentTblId = id;
    tblBtns.forEach((btn) => {
      const isActive = btn.dataset.target === id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-current', isActive ? 'true' : 'false');
      if (isActive && tblNavEl && tblNavEl.scrollWidth > tblNavEl.clientWidth) {
        const left = btn.offsetLeft - (tblNavEl.clientWidth - btn.offsetWidth) / 2;
        tblNavEl.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    });
  };

  const updateStickyTables = () => {
    const mH = mastheadEl ? mastheadEl.getBoundingClientRect().height : 56;
    const tH = tblNavEl ? tblNavEl.getBoundingClientRect().height : 54;
    const pinTop = mH + tH;
    let activeId = tblCards[0] ? tblCards[0].id : '';
    const isDesktop = desktopMQ.matches;

    mirrorPairs.forEach((p) => {
      const rect = p.card.getBoundingClientRect();
      const headH = p.headEl ? p.headEl.getBoundingClientRect().height : 54;
      const isStuck = rect.top <= pinTop + 1 && rect.bottom > pinTop + headH;
      if (p.stickyBar) p.stickyBar.classList.toggle('is-stuck', isStuck);
      if (p.mirror && p.thead) {
        if (isDesktop) {
          p.mirror.classList.remove('is-visible');
        } else {
          const theadRect = p.thead.getBoundingClientRect();
          const showMirror = theadRect.top < pinTop + headH && rect.bottom > pinTop + headH + theadRect.height + 8;
          p.mirror.classList.toggle('is-visible', showMirror);
          if (showMirror && p.scroller) p.mirror.scrollLeft = p.scroller.scrollLeft;
        }
      }
      if (rect.top <= pinTop + 28) activeId = p.card.id;
    });
    if (activeId) setActiveTblTab(activeId);
  };

  tblBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const { mH, tH } = measureStickyOffsets();
      setActiveTblTab(target.id);
      const y = target.getBoundingClientRect().top + window.scrollY - mH - tH - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    });
  });

  measureStickyOffsets();
  syncMirrorWidths();
  updateStickyTables();
  if (tblBtns[0]) tblBtns[0].setAttribute('aria-current', 'true');
  window.addEventListener('scroll', updateStickyTables, { passive: true });
  window.addEventListener('resize', () => {
    measureStickyOffsets();
    syncMirrorWidths();
    updateStickyTables();
  }, { passive: true });
  desktopMQ.addEventListener('change', () => {
    measureStickyOffsets();
    syncMirrorWidths();
    updateStickyTables();
  });

  // Scroll-spy for nav.chapter-nav links
  const navLinks = Array.from(document.querySelectorAll('.chapter-nav__link[href^="#"]'));
  const navTargets = navLinks
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((item) => item.el);
  const updateActiveNav = () => {
    const marker = window.scrollY + 140;
    let current = navTargets[0];
    for (const item of navTargets) {
      const top = item.el.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = item;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && navTargets.length) {
      current = navTargets[navTargets.length - 1];
    }
    if (current) {
      navLinks.forEach((l) => l.classList.toggle('is-active', l === current.link));
    }
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Scrollytelling active step highlights
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const st = entry.target;
        const parent = st.closest('.steps-col');
        if (parent) parent.querySelectorAll('.step').forEach(s => s.classList.remove('is-active'));
        st.classList.add('is-active');
        if (st.dataset.zone) {
          document.querySelectorAll('#act2Scrolly .receipt-tab').forEach(b => b.classList.toggle('is-active', b.dataset.zone === st.dataset.zone));
          renderFloorPlan(st.dataset.zone);
        }
        if (st.dataset.lever) {
          document.querySelectorAll('.annot-btn').forEach(b => b.classList.toggle('is-active', b.dataset.lever === st.dataset.lever));
          renderCostStack(st.dataset.lever);
        }
      }
    }, { threshold: 0.55 });
    document.querySelectorAll('.step').forEach(s => io.observe(s));
  }
});
