# official-page-check

Trang tĩnh để người dùng dán link page Facebook và kiểm tra page đó có phải page chính thức của công ty không.
Dữ liệu và đăng nhập admin dùng Supabase, host bằng GitHub Pages. Không có server riêng.

- `index.html`: trang kiểm tra công khai
- `admin.html`: admin đăng nhập, thêm hoặc xoá page
- `supabase/schema.sql`: bảng, RLS, RPC `check_official_page`

## Cài đặt

1. **Supabase**: tạo project, vào SQL Editor và chạy `supabase/schema.sql`.
2. **Tắt đăng ký tự do**: Authentication > Sign In / Providers > tắt *Allow new users to sign up*.
   Kể cả khi quên tắt, user lạ vẫn không có quyền vì không nằm trong bảng `admins`.
3. **Tạo admin**: Authentication > Users > Add user (email + mật khẩu). Copy `User UID` rồi chạy:
   ```sql
   insert into admins (user_id) values ('<User UID>');
   ```
4. **Điền `config.js`**: Project URL và publishable key `sb_publishable_...` (Project Settings > API Keys). Không dùng `service_role` key.
5. **GitHub Pages**: push repo lên GitHub, vào Settings > Pages, chọn Deploy from branch `main` / root.
   Trang kiểm tra nằm ở `https://<user>.github.io/<repo>/`, trang admin ở `.../admin.html`.

## Test

```
node page-key.test.mjs
```
