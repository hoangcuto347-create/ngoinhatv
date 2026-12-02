# Ngôi nhà Tiếng Việt – bản xem thử (GitHub Pages)

Đây là **bản giao diện tĩnh**: đủ 6 trang học, trò chơi, viết chữ, chơi không cần đăng nhập, tiến độ lưu
trên máy. **Chưa có** đăng nhập, quản lý, kho video (cần máy chủ, xem gói `ngoi-nha-tieng-viet-server`).

## Đưa lên GitHub Pages (miễn phí, có HTTPS)
1. Tạo tài khoản tại https://github.com/signup
2. Bấm dấu **+** góc trên → **New repository**. Đặt tên (ví dụ `ngoinhatv`), chọn **Public**, bấm **Create repository**.
3. Bấm **uploading an existing file**, giải nén zip này rồi **kéo thả tất cả file** vào (nhớ cả file `.nojekyll`),
   bấm **Commit changes**.
4. Vào **Settings → Pages**. Mục *Build and deployment*: Source chọn **Deploy from a branch**, Branch chọn
   **main** và thư mục **/ (root)**, bấm **Save**.
5. Chờ 1–3 phút, tải lại trang Settings → Pages sẽ hiện địa chỉ:
   `https://TEN-GITHUB.github.io/ngoinhatv/`

## Dùng tên miền của bạn (đang đăng ký ở WordPress.com)
1. Trong GitHub: Settings → Pages → **Custom domain**, nhập `hoc.tenmiencuaban.com`, bấm Save.
2. Trong WordPress.com: **Upgrades → Domains →** chọn tên miền **→ DNS records → Add record**:
   - Loại **CNAME**, Tên **hoc**, Giá trị **TEN-GITHUB.github.io**
3. Chờ vài phút đến vài giờ, rồi quay lại GitHub tick **Enforce HTTPS**.

## Cài thành app trên điện thoại
Android: Chrome → menu ⋮ → **Cài đặt ứng dụng**. iPhone: Safari → Chia sẻ → **Thêm vào MH chính**.
