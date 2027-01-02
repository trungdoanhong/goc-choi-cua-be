# Góc chơi của bé

Trang project.imiu.info, chia hai phần:

- Game cho bé: Thế giới loài ong, Thế giới loài kiến, Tủ đồ lấp lánh, Bé đọc sách (mỗi trò một kho riêng) và Tiệm bánh Toán học (thư mục `tiem-banh/` trong kho này, tạo bằng lệnh đóng gói, đừng sửa tay).
- Li kì khoa học: Sinh vật trên Trái Đất, Thành phố bên trong bé, Vũ trụ của chúng ta (đặt trên Cloudflare Workers).

## Các trò nằm chung ở đây

Mỗi thư mục trò (`the-gioi-loai-kien`, `the-gioi-loai-ong`, `tu-do-lap-lanh`, `be-doc-sach`) là bản chép từ kho cùng tên. Đừng sửa ở đây: sửa ở kho riêng, rồi chạy "Gom các trò" trong Actions để chép sang ngay; lịch tự chạy của GitHub hay trễ nhiều giờ (`.github/workflows/gom.yml`). Phần dùng chung (vuốt quay lại, nút tròn chọn trò) nằm trong `cong-cu/chung.js`.

Trang chạy trên Cloudflare Pages (dự án `goc-choi-cua-be`, tên miền project.imiu.info) từ 2/1/2027: đẩy lên `main` là tự đăng sau khoảng một phút. `_worker.js`, `_routes.json`, `_headers` chỉ dành cho Cloudflare; thêm trò mới thì thêm index.html (và audio/* nếu có mp3) của trò vào `_routes.json`.
