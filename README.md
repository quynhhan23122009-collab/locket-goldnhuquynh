# LOCKET GOLD — GitHub Pages

## 5 tệp cần upload
- `index.html` — trang chủ
- `style.css` — giao diện
- `app.js` — chức năng đặt yêu cầu demo
- `admin.html` — trang quản trị demo
- `README.md` — hướng dẫn này

## Chạy thử trên máy
Mở `index.html` bằng trình duyệt. Chọn gói và gửi yêu cầu thử. Mở `admin.html` trên cùng trình duyệt để xem đơn demo.

## Đưa website lên GitHub Pages miễn phí
1. Đăng nhập GitHub, tạo repository **Public** tên `locket-gold`.
2. Vào repository → **Add file → Upload files**.
3. Upload đúng 5 tệp trên trực tiếp vào thư mục gốc (root), không đặt trong thư mục con.
4. Nhấn **Commit changes**.
5. Vào **Settings → Pages**.
6. Trong **Build and deployment**, chọn **Deploy from a branch**.
7. Chọn branch `main`, folder `/ (root)`, nhấn **Save**.
8. Chờ GitHub triển khai. Địa chỉ có dạng `https://TEN-GITHUB-CUA-BAN.github.io/locket-gold/`.

Trang admin demo: `https://TEN-GITHUB-CUA-BAN.github.io/locket-gold/admin.html`

## Giới hạn và an toàn
- Đây là website tĩnh demo. Đơn hàng lưu bằng LocalStorage của trình duyệt; không đồng bộ sang thiết bị khác và không được gửi tới người bán.
- Không có cổng thanh toán, xác nhận thanh toán, đăng nhập Admin an toàn hoặc backend.
- Không nhập mật khẩu, OTP, thông tin thẻ hay dữ liệu nhạy cảm.
- Muốn vận hành bán hàng thật cần backend, cơ sở dữ liệu, xác thực quản trị và cổng thanh toán hợp pháp.
- LOCKET GOLD là trang giới thiệu độc lập, không phải website chính thức của Locket. Không dùng DNS để mở khóa hoặc can thiệp dịch vụ Locket.

## Tên miền riêng (không bắt buộc)
Chỉ cấu hình DNS khi đã sở hữu tên miền. Làm theo hướng dẫn Custom domain trong GitHub Pages và DNS của nhà đăng ký tên miền. Không cần DNS để dùng địa chỉ `github.io`.
