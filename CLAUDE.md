# Hương Vị Xưa — tiệm bánh truyền thống (monorepo)

Một đề tài dùng chung cho 2 môn (Backend + Frontend). Dữ liệu nằm hoàn toàn ở MongoDB, không còn SQLite.

```
huong-vi-xua/
├─ backend/    Express 5 + Mongoose (cổng 3000) — toàn bộ API và logic
└─ frontend/   Next.js 16 (cổng 3001) — giao diện người dùng, chỉ gọi API
```

## Chạy dự án
```bash
# terminal 1 — bật backend trước
cd backend && npm install && npm run dev
# terminal 2
cd frontend && npm install && npm run dev -- -p 3001   # mở http://localhost:3001
```
- `backend/.env`: `PORT=3000`, `MONGO_URI=mongodb+srv://.../HuongViXua` (phải có tên database ở cuối). **Không commit**, gửi riêng cho team.
- `frontend/.env.local`: `API_URL=http://localhost:3000` (frontend không bao giờ nối thẳng Mongo).
- Backend tắt hoặc chưa import data thì web báo 502 / không có sản phẩm.

## Database (MongoDB Atlas, database `HuongViXua`)
Tên collection viết hoa kiểu PascalCase, khớp với những gì đã import bằng Compass:
`SanPham`, `DanhMucSanPham`, `ThuongHieu` (CRUD cho môn Backend) và `CaiDat`, `VungMien`, `VouCher` (chữ C hoa là tên thật trong DB), `BaiViet`, `DanhGia`, `DonHang`; `NguoiDung`, `Phien`, `LienHe` tự tạo khi dùng.
- Data mẫu: `backend/data/*.json` (Extended JSON, import bằng Compass: Add Data → Import JSON). Mỗi loại 100 bản ghi: danh mục, thương hiệu, sản phẩm, đánh giá. Voucher 4, blog 4, vùng miền 3, cài đặt 7, đơn demo 1.
- `nguoi_dung.json`, `phien.json`, `lien_he.json`, `don_hang_khach.json` là dữ liệu thật của khách xuất từ Mongo: bị ignore, **không commit**. `san_pham.json` có 101 bản ghi. Bản dữ liệu giả cùng cấu trúc là `*.mau.json` (mật khẩu `matkhau123`), được commit.
- Đổi tên collection thì sửa tham số cuối của `mongoose.model(...)` trong `backend/models/`.
- `_id` của danh mục, thương hiệu, sản phẩm là số tự tăng (controller tự tính). Mã sản phẩm trên giao diện là `sku` (`HVX-0001`...), tức `_id` 1.

## Backend (`backend/`)
- `models/` (DanhMuc, SanPham, ThuongHieu mỗi file một model; `hvx.js` gom các model phụ), `controllers/`, `routes/`, `utils/` (`auth.js`: scrypt + phiên cookie `hvx_sid`; `catalog.js`: đổi sản phẩm Mongo sang dạng giao diện dùng).
- API CRUD (dùng Postman): `/api/danh-muc`, `/api/thuong-hieu`, `/api/san-pham` (+ `/noi-bat`, `/thuong-hieu/:id`, `?id_danh_muc=`).
- API cho web (`routes/hvxRoutes.js`): `GET /api/du-lieu` (toàn bộ data giao diện), `/me`, `/track`, `/my-orders`, `POST /register`, `/login`, `/logout`, `/orders`, `/reviews`, `/contacts`. Tính tiền đơn hàng ở server (`priceOrder` trong `hvxController.js`), không tin số tiền từ trình duyệt.
- Postman: import `backend/Huong-Vi-Xua.postman_collection.json` (biến `base_url`), gọi thẳng cổng 3000. Postman tự giữ cookie đăng nhập.
- Đã sửa lỗi gốc: `getSanPham` ở backend nen-thom thiếu `findById`.
- Chưa có phân quyền admin: API sửa/xóa sản phẩm hiện không cần đăng nhập.

## Frontend (`frontend/`)
- Next.js App Router + React component (đã bỏ HTML cũ, `legacy/` và `app.js`). Trang nằm trong `app/`, gom nhóm `(shop)`, `(order)`, `(content)`, `(account)` (ngoặc đơn không vào URL); chi tiết là `/products/[slug]`, `/blog/[slug]`. Link cũ `*.html`, `product-detail?slug=`, `blog-detail?slug=` được redirect. Frontend không có controller.
- `components/`: `head/` (thanh thông báo, header), `nav/` (menu desktop, mobile), `slide/` (banner, hero slider, chữ chạy), `body/<trang>/` (nội dung), `foot/` (footer, thẻ lộc), `shared/` (giỏ hàng `shop.js`, localStorage `store.js`, thẻ sản phẩm, lớp phủ).
- `lib/cart.js`: tính tiền giỏ hàng (hàm thuần), kiểm tra bằng `node lib/cart.test.mjs`. Server vẫn tính lại tiền khi đặt đơn.
- `app/layout.js` lấy `GET /api/du-lieu` ở server rồi đưa vào `ShopProvider`.
- `app/api/[...path]/route.js`: proxy **chỉ** các endpoint của web (allowlist) sang backend, chuyển cookie; chặn POST không phải JSON (CSRF). CRUD sản phẩm/danh mục/thương hiệu không đi qua đây.
- React Compiler đang bật: đừng đọc thuộc tính của biến có thể `null` bên trong hàm con (đã từng làm crash `FortuneCards`), truyền giá trị qua tham số.
- Ảnh sản phẩm: data Mongo chỉ có đường dẫn giả; `utils/catalog.js` gán ảnh có sẵn trong `public/assets/images` theo tên bánh.
- Số sao (4.8) và số lượt đánh giá trên thẻ sản phẩm là số giả, không tính từ collection `DanhGia`.

## Cấu trúc monorepo / git
- `.git` và `.gitignore` ở thư mục gốc; ignore dùng `**/` để áp cho cả hai thư mục con. `.env*` và `graphify-out/` bị ignore.
- Sơ đồ code: `graphify-out/graph.html` (tạo bằng `/graphify`, không commit).
- Đã xóa: thư mục `frontend/db/` (SQLite), `lib/api.js`, các ảnh/README mẫu của Next.js, `AGENTS.md`.

## Việc còn mở
- Trang admin (cần thêm đăng nhập + quyền admin cho API sửa/xóa).
- Menu danh mục trên mobile (chưa kiểm tra có bị 100 mục không).
- Tạo `backend/.env.example` (cần thêm `!.env.example` vào `.gitignore`) và `README.md` gốc cho team.
- Dữ liệu SQLite cũ (user/đơn đã tạo) không được chuyển sang Mongo.
