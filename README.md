# Học tốt Trí tuệ nhân tạo từ lớp 6 đến lớp 9

Phần mềm hỗ trợ học, luyện tập, kiểm tra Trí tuệ nhân tạo lớp 6 – 9 và tổ chức Rung chuông vàng bằng thẻ tương tác.

Địa chỉ: https://thcsthanhthuyhue-ai.github.io/phanmemHoctotTrituenhantao_THCS/

- **Nhóm tác giả:** Phạm Văn Giáp (THCS Phú Hồ), Nguyễn Văn Cần (THCS Thanh Thủy), Lê Thị Lệ Mỹ (THCS Hùng Vương)
- **Cộng tác viên:** NGƯT. ThS. Lê Thanh Sơn (Chuyên viên Sở GD&ĐT), NGƯT. ThS. Nguyễn Thị Ánh Hà (THPT Nguyễn Trường Tộ), ThS. Phan Văn Công (Hiệu trưởng THCS Thanh Thủy), Cử nhân Tin học Trần Duy Chung (Phó Hiệu trưởng THCS Thanh Thủy), ThS. Lê Văn Quý (Phó Hiệu trưởng THCS Thanh Thủy), Hồ Phúc Quang (Hiệu trưởng THCS Hùng Vương), Phùng Hữu Kim Quân (học viên cao học chuyên ngành Tin học, Phó Hiệu trưởng THCS Thanh Thủy), Cử nhân Tin học Lê Duy Anh Sơn (THCS Mỹ Thượng), Võ Khôi Nguyên (học sinh THCS Thanh Thủy), Phan Văn Hậu (học sinh THCS Thanh Thủy)
- **Đơn vị:** THCS Phú Hồ – THCS Thanh Thủy – THCS Hùng Vương – Thành phố Huế

## Trang chủ

| Khu | Mục |
|---|---|
| 🎒 Học sinh | Khám phá AI (sơ đồ tư duy), Luyện tập (8 dạng), Kiểm tra (thang điểm 10, chống gian lận), Song ngữ |
| 🔔 Rung chuông vàng | Đến 300 học sinh, 1 – 4 điện thoại quét cùng lúc |
| 👩‍🏫 Giáo viên | Kiểm tra bằng thẻ, Điện thoại quét thẻ, Lớp học tương tác, In thẻ, Đề của giáo viên, Kết quả |
| 🔐 Quản trị | Duyệt tài khoản, Danh sách học sinh, Cài đặt, Hướng dẫn |

## Nội dung

- 48 bài (4 khối × 12 bài), theo bộ sách *Giáo dục Trí tuệ nhân tạo (Nội dung cốt lõi)* lớp 6, 7, 8, 9 (NXB Đại học Huế, 2026).
- Mỗi bài có mã yêu cầu cần đạt (`yc`), câu hỏi soạn theo sách, câu chỉ dùng khi kiểm tra (`kt`) và nhiệm vụ thực hành (`tl`). `cauDanhGia` trong `js/khoi.js` dựng thêm câu kiểm tra từ bài ghép cột, phân loại, sắp xếp của chính bài đó.
- Khi đổi thứ tự hoặc số lượng câu hỏi, tăng `NGAN_HANG` trong `js/khoi.js` để bài làm cũ không bị ghép nhầm câu.
- Rung chuông vàng chỉ dùng câu soạn trực tiếp, xếp Biết → Hiểu → Vận dụng.
- Quản trị kiểm duyệt đề bằng nút **🔒 Kết xuất đề** ở cuối trang Luyện tập, Kiểm tra (cần mật khẩu quản trị).

## Nhiều điện thoại quét cùng lúc (`js/nhieu-may.js`)

Mỗi phiên là một tài liệu Firestore `live/AI_…`. Máy tính ghi trạng thái (`st`) và danh sách (`ds`). Mỗi điện thoại nhận một ô `d1` … `d4` và chỉ ghi vào ô của mình nên không đè dữ liệu của nhau. Máy tính đọc khoảng mỗi giây và gộp. Đáp án đúng không được gửi xuống điện thoại.

## Tài khoản demo cho ban giám khảo (`js/ban-demo.js`)

Mở địa chỉ phần mềm thêm `#giamkhao`, hoặc bấm nút *Ban giám khảo* ở cuối trang chủ. Demo có đủ quyền Học sinh, Giáo viên, Quản trị trên dữ liệu mẫu lưu trong trình duyệt; không ghi máy chủ thật, chỉ đọc con số lượt truy cập. Mật khẩu do nhóm tác giả cung cấp, kho này chỉ lưu mã băm.

## Firebase

`js/cau-hinh.js` đang dùng chung dự án Firebase với *Phòng học đa năng KHTN 6* (cùng tài khoản giáo viên, trường, danh sách lớp). Dữ liệu của phần mềm này có trường `app = "ai"`; lượt truy cập ở `stats/ai_visits`, cài đặt ở `config/ai_settings`. Muốn tách riêng: tạo dự án Firebase mới, dán `firestore.rules`, thay `apiKey`, `projectId`, `super` trong `js/cau-hinh.js`.

## Cấu trúc

```
lop6 … lop9/          du-lieu.js, bai-1-6.js, bai-7-12.js, xong.js
js/khoi.js            khai báo khối, sơ đồ tư duy, sinh câu bổ sung
js/trang-chu.js       trang chủ, các trang học sinh, kết xuất đề
js/the-tuong-tac.js   kiểm tra bằng thẻ, Rung chuông vàng
js/nhieu-may.js       2 – 4 điện thoại quét, bảng đã quét / chưa quét
js/lop-tuong-tac.js   nhận dạng thẻ, lớp học tương tác, kết nối Firestore
js/thanh-pho.js       tài khoản giáo viên, quản trị
```

Sửa câu hỏi: trong khối `BAI({ … })`, phương án **đầu tiên** của `MC(...)` là đáp án đúng. Sau khi sửa, tăng số `V` trong `index.html`.

## Bảo mật

- Không ghi mật khẩu vào kho này. Mật khẩu vòng ngoài chỉ lưu dạng mã băm (hằng `OUTER` trong `js/tai-khoan.js`).
- Câu hỏi và đáp án có sẵn nằm trong mã nguồn công khai. Với bài kiểm tra lấy điểm quan trọng, nên dùng **Đề của giáo viên**.
- Không đưa danh sách học sinh lên kho công khai.
