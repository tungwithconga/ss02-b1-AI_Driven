# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `2f49e89` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân `filterByStatus` trong `src/filters.js`; 3 test cũ + phần A qua, 7 lỗi còn lại đều của B, C, D; thử `' Done '` ra T3, không truyền/`null`/`5` ra đủ T1..T6 và là mảng mới, `done: 'false'`/`1`/thiếu trường đều tính là chưa xong |
| 2 | B | `f54bc85` | Auto | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ ở `src/report.js`; 2 test phần B qua; chạy với TZ Asia/Ho_Chi_Minh, UTC, America/Los_Angeles, Pacific/Kiritimati đều ra `{ Nam: 2, 'Chưa giao': 1 }` (07/12 09:00, 23:59) và `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }` (08/12 00:30); `new Date('x')`, chuỗi, `null` ném `Thời điểm không hợp lệ`; danh sách gốc không đổi |
| 3 | C | `d70933f` | Auto | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân `renameTask` trong `src/tasks.js`; 3 test phần C qua, 2 lỗi còn lại của phần D; thử `'   '`/`null`/`123` ra `Tiêu đề phải là chuỗi khác rỗng`, 60 ký tự (kể cả có khoảng trắng hai đầu) nhận, 61 ký tự ra `Tiêu đề tối đa 60 ký tự`, `T9` ra `Không có việc T9`; danh sách gốc giữ `Họp nhóm` |
| - | D | `b29b395` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js`; 14 test qua; thử `'ACTIVE'` ra `Tất cả (6) · [Đang làm (5)] · Đã xong (1)`, `' Done '` chọn Đã xong, `undefined`/`null`/`'xyz'`/`7` chọn Tất cả |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong repo todo-sprint, chỉ sửa tệp src/filters.js, không sửa tệp nào khác, không cài gói npm. Viết thân hàm filterByStatus(tasks, status): 'all' trả mọi việc, 'active' trả việc chưa xong, 'done' trả việc đã xong. Một việc đã xong khi và chỉ khi done === true; false, chuỗi 'false', số 1 hoặc không có trường done đều là chưa xong. status bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done'); giá trị khác, kể cả không truyền, null hoặc số, thì trả mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự, không đổi danh sách hay việc truyền vào. Xong thì chạy npm test và báo kết quả.

### Lượt 2

Trong repo todo-sprint, chỉ sửa tệp src/report.js, không sửa tệp nào khác, không cài gói npm. Viết thân hàm countOverdueByAssignee(tasks, now) trả đối tượng { tên người: số việc quá hạn }, chỉ có người có ít nhất 1 việc, không ai thì {}. Quá hạn là việc chưa xong (done !== true) và có due dạng YYYY-MM-DD trước ngày của now theo giờ máy; due đúng ngày hôm nay chưa quá hạn; due null, chuỗi rỗng hoặc không có thì bỏ qua. So sánh bằng ngày lấy từ now.getFullYear/getMonth/getDate, không dùng new Date(due) vì sẽ hiểu là UTC; phải đúng ở mọi múi giờ. Tên người bỏ khoảng trắng hai đầu; trống, null hoặc không có thì ghi 'Chưa giao'. now không phải Date hợp lệ thì throw new Error('Thời điểm không hợp lệ'). Không đổi danh sách truyền vào. Xong thì chạy npm test và báo kết quả.

### Lượt 3

Trong repo todo-sprint, chỉ sửa tệp src/tasks.js (chỉ thân hàm renameTask, giữ nguyên dữ liệu tasks và markDone), không sửa tệp nào khác, không cài gói npm. renameTask(list, id, newTitle) trả danh sách mới, việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu, các trường khác và các việc khác giữ nguyên. Kiểm tra theo thứ tự và ném Error với đúng thông báo, không đổi danh sách gốc: newTitle không phải chuỗi hoặc rỗng sau khi trim -> 'Tiêu đề phải là chuỗi khác rỗng'; dài hơn 60 ký tự sau khi trim -> 'Tiêu đề tối đa 60 ký tự'; không có việc mã id -> 'Không có việc ' + id (ví dụ 'Không có việc T9'). Xong thì chạy npm test và báo kết quả.
