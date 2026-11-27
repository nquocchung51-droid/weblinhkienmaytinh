# Chọn Linh Kiện PC — mã nguồn

## Chạy website

1. Giải nén thư mục dự án.
2. Mở `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox).
3. Cần kết nối Internet để tải Google Fonts và ảnh sản phẩm đang được tham chiếu từ các website bên ngoài.

## Cấu trúc thư mục

```text
Chon_Linh_Kien_PC/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── assets/
│   ├── images/
│   │   ├── cpu/
│   │   ├── gpu/
│   │   ├── ram/
│   │   ├── motherboard/
│   │   ├── storage/
│   │   └── other/
│   └── icons/
├── docs/
│   └── IMAGE_SOURCES.md
└── README.md
```

## Vai trò các thành phần

- `index.html`: cấu trúc nội dung và bố cục trang.
- `css/styles.css`: toàn bộ kiểu dáng, hiệu ứng và responsive.
- `js/app.js`: dữ liệu mẫu, tra cứu, lọc, so sánh, tư vấn và các tương tác.
- `assets/images/`: nơi lưu ảnh sản phẩm nội bộ, phân theo nhóm linh kiện.
- `assets/icons/`: nơi lưu biểu tượng dùng chung.
- `docs/IMAGE_SOURCES.md`: ghi chú nguồn ảnh tham khảo.

## Lưu ý

Bản này giữ nguyên thiết kế Liquid Glass, màu sắc, font, hiệu ứng, nội dung và chức năng hiện có; thay đổi lần này chỉ là tổ chức lại thư mục và cập nhật đường dẫn CSS/JavaScript trong HTML.

Ảnh sản phẩm hiện vẫn được tải từ URL bên ngoài trong `js/app.js`; các thư mục ảnh trong `assets/images/` đang là thư mục chờ để bổ sung ảnh tải về sau. Một số ảnh tham khảo có thể đại diện cho cả nhóm linh kiện, không nhất thiết trùng chính xác model/SKU. Dữ liệu linh kiện và giá là dữ liệu mẫu, không phải giá bán được xác nhận theo thời gian thực.
