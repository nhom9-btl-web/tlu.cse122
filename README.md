# Nhật ký đọc sách và theo dõi tiến độ

Nhật ký đọc sách và theo dõi tiến độ là website giúp người dùng tìm kiếm, quản lý và theo dõi quá trình đọc sách. Dự án được xây dựng theo yêu cầu của bài tập lớn môn Phát triển ứng dụng web cơ bản.

## Thông tin nhóm

| Thành viên | Các trang phụ trách |
| --- | --- |
| Nguyễn Yến Nhi | `index.html`, `login.html`, `register.html` |
| Phạm Thị Linh | `search-books.html`, `book-detail.html`, `bookshelf.html` |
| Cấn Xuân Hùng | `add-book.html`, `reviews.html`, `profile.html` |

## Mục tiêu đề tài

Website hỗ trợ người đọc:

- Tìm kiếm và xem thông tin sách.
- Thêm sách vào tủ cá nhân.
- Theo dõi trạng thái đọc.
- Cập nhật số trang đã đọc.
- Viết đánh giá và lưu cảm nhận.
- Xem thống kê quá trình đọc sách.

## Phân công công việc

### Thành viên 1 - Ba trang đầu

- `index.html`: Trang chủ và danh sách sách gợi ý.
- `login.html`: Đăng nhập tài khoản.
- `register.html`: Đăng ký tài khoản.
- Xây dựng bố cục chung, điều hướng và giao diện ban đầu.

### Thành viên 2 - Ba trang giữa

- `search-books.html`: Tìm kiếm sách qua Open Library API.
- `book-detail.html`: Xem chi tiết sách, ghi chú, trạng thái và tiến độ đọc.
- `bookshelf.html`: Quản lý tủ sách theo trạng thái đọc.
- Đồng bộ màu sắc, navbar, card sách và giao diện responsive.

### Thành viên 3 - Ba trang cuối

- `add-book.html`: Thêm sách thủ công hoặc cập nhật tiến độ.
- `reviews.html`: Tổng hợp đánh giá và bài cảm nhận.
- `profile.html`: Hiển thị thống kê số trang đã đọc.
- Liên kết dữ liệu đánh giá, tiến độ và thông tin người dùng.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript ES6+
- Bootstrap 5.3.3
- Open Library API
- Firebase Authentication
- Firebase/Cloud Firestore
- LocalStorage cho dữ liệu tạm trong quá trình hoàn thiện giao diện
- Google Fonts - Be Vietnam Pro hoặc Inter

## Danh sách trang

| STT | Trang | File | Chức năng |
| ---: | --- | --- | --- |
| 1 | Trang chủ | `index.html` | Trang chủ và sách gợi ý |
| 2 | Đăng nhập | `login.html` | Đăng nhập bằng tài khoản |
| 3 | Đăng ký | `register.html` | Tạo tài khoản mới |
| 4 | Tìm kiếm sách | `search-books.html` | Tìm sách bằng Open Library API |
| 5 | Chi tiết sách | `book-detail.html` | Xem thông tin, ghi chú và cập nhật tiến độ |
| 6 | Tủ sách | `bookshelf.html` | Phân loại sách theo trạng thái đọc |
| 7 | Thêm sách | `add-book.html` | Thêm thủ công hoặc cập nhật tiến độ |
| 8 | Đánh giá | `reviews.html` | Tổng hợp bài đánh giá |
| 9 | Hồ sơ | `profile.html` | Thống kê số trang đã đọc |

## Chức năng chính

- Tìm kiếm sách theo tên hoặc tác giả.
- Hiển thị ảnh bìa, tên sách, tác giả, năm xuất bản và số trang.
- Thêm sách vào tủ cá nhân.
- Lọc sách theo ba trạng thái:
  - `want-to-read`: Muốn đọc
  - `reading`: Đang đọc
  - `finished`: Đã đọc
- Cập nhật số trang hiện tại.
- Tính phần trăm tiến độ đọc.
- Lưu đánh giá bằng sao và cảm nhận.
- Chỉnh sửa hoặc xóa sách khỏi tủ.
- Hiển thị thống kê số lượng sách và số trang đã đọc.

## Cấu trúc thư mục

```text
tlu.cse122/
├── assets/
│   ├── readtrack-icon.png
│   └── readtrack-logo.jpg
├── css/
│   └── style.css
├── js/
│   ├── api.js
│   ├── app.js
│   ├── auth.js
│   ├── books.js
│   └── firebase-config.js
├── index.html
├── login.html
├── register.html
├── search-books.html
├── book-detail.html
├── bookshelf.html
├── add-book.html
├── reviews.html
├── profile.html
├── firestore.rules
└── README.md
```
## Cách chạy dự án

1. Mở thư mục `tlu.cse122` bằng Visual Studio Code.
2. Cài tiện ích **Live Server** nếu chưa có.
3. Nhấn chuột phải vào `index.html`.
4. Chọn **Open with Live Server**.
5. Mở các trang trong nhóm qua thanh điều hướng.

Hoặc chạy bằng terminal:

```bash
cd tlu.cse122
python -m http.server 5500
```

Sau đó truy cập:

```text
http://localhost:5500
```

## Kích hoạt Firestore Security Rules

1. Mở [Firebase Console](https://console.firebase.google.com/) và tạo hoặc chọn một project Firebase.
2. Trong Firebase Console, mở **Build > Authentication**, chọn **Get started** và bật phương thức đăng nhập phù hợp (ví dụ **Email/Password**).
3. Mở **Build > Firestore Database**, chọn **Create database** và tạo database.
4. Cài Firebase CLI nếu máy chưa có:

```bash
npm install -g firebase-tools
```

5. Mở terminal tại thư mục dự án `tlu.cse122`, đăng nhập và liên kết project:

```bash
firebase login
firebase use --add
```

Chọn project Firebase đã tạo ở bước 1 và đặt một alias (ví dụ `default`).

6. Kiểm tra và triển khai chỉ Security Rules:

```bash
firebase deploy --only firestore:rules
```

Sau khi triển khai, dữ liệu tủ sách cần lưu theo cấu trúc:

```text
users/{uid}/books/{bookId}
```

Chỉ người dùng đã đăng nhập mới được đọc hoặc ghi dữ liệu dưới `users/{uid}` của chính họ. Các collection không được khai báo trong `firestore.rules` sẽ bị từ chối truy cập.

## Luồng sử dụng

1. Người dùng đăng ký hoặc đăng nhập.
2. Tìm sách bằng tên hoặc tác giả.
3. Mở trang chi tiết sách.
4. Thêm cuốn sách vào tủ cá nhân.
5. Chọn trạng thái đọc.
6. Cập nhật số trang đã đọc.
7. Viết đánh giá hoặc cảm nhận.
8. Xem danh sách và thống kê trong tủ sách hoặc trang hồ sơ.

## Cấu trúc dữ liệu sách

```javascript
{
  bookId: "",
  title: "",
  author: "",
  coverUrl: "",
  totalPages: 0,
  currentPage: 0,
  status: "wantToRead",
  rating: 0,
  review: ""
}
```

Công thức tính phần trăm tiến độ:

```text
currentPage / totalPages * 100
```

Khi trạng thái chuyển sang `finished`, trang hiện tại được cập nhật bằng tổng số trang nếu dữ liệu số trang có sẵn.

## Lưu trữ dữ liệu

Đề tài thống nhất lưu dữ liệu theo tài khoản người dùng:


```text
users/{uid}/books/{bookId}
```

Trong giai đoạn phát triển giao diện, dữ liệu tủ sách có thể lưu tạm trong `localStorage`. Khi hoàn thiện Firebase, dữ liệu cần được lưu trong Cloud Firestore và chỉ cho phép người dùng đọc, ghi hoặc xóa dữ liệu của chính mình.

Không đưa Firebase secret hoặc API key nhạy cảm lên GitHub công khai.

## Quy định giao diện

- Tên website: ReadTrack.
- Logo dẫn tới `index.html`.
- Giao diện tối giản, hiện đại và thân thiện.
- Màu chủ đạo Sage: `#6B8F71`.
- Màu nút chính: `#527A5A`.
- Màu nền kem: `#F7F5EF`.
- Màu chữ: `#333333`.
- Font chữ: Be Vietnam Pro hoặc Inter.
- Navbar dùng chung cho toàn bộ 9 trang.
- Tương thích desktop và mobile.

