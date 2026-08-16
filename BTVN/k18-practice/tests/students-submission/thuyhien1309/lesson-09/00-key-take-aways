1. Git Merge & Các Khái Niệm Phổ Biến
Quá trình merge (hợp nhất) trong Git dùng để gom các thay đổi từ một nhánh (branch) khác vào nhánh hiện tại.

A. Conflict (Xung đột)
Khái niệm: Xảy ra khi Git không thể tự động hợp nhất các thay đổi. Điều này thường do cùng một dòng code ở một file bị chỉnh sửa khác nhau trên 2 nhánh, hoặc 1 nhánh xóa file trong khi nhánh kia đang chỉnh sửa file đó.

Cách giải quyết (Workflow):

Khi chạy git merge, Git sẽ thông báo file bị xung đột.

Mở file bị conflict, bạn sẽ thấy các đánh dấu từ Git:

Plaintext
Code của bạn ở nhánh hiện tại
Xóa các ký tự đánh dấu (<<<<<<<, =======, >>>>>>>) và giữ lại đoạn code đúng/chỉnh sửa theo ý muốn.

Lưu file, chạy git add <tên-file> để xác nhận đã giải quyết conflict.

Chạy git commit để hoàn tất quá trình merge.

B. Squash (Nén / Gộp Commit)
Khái niệm: Kỹ thuật gộp tất cả các commit nhỏ lẻ, tạm thời (WIP - Work In Progress) từ nhánh tính năng (feature branch) thành 1 commit duy nhất trước khi hợp nhất vào nhánh chính (main/master/develop).

Mục đích: Giúp lịch sử commit (commit log) của nhánh chính luôn sạch sẽ, dễ theo dõi và rollback khi cần.

Cách thực hiện:

Qua lệnh Merge: git merge --squash <tên-nhánh>

Hoặc qua Interactive Rebase: git rebase -i HEAD~N (với N là số lượng commit muốn gộp).

C. Rebase
Khái niệm: Quá trình di chuyển hoặc "chèn" các commit từ một nhánh này lên đầu nhánh khác, thay vì tạo ra một commit merge mới.

Cách thực hiện:
Chuyển sang nhánh tính năng: git checkout <tên-nhánh-tính-năng>
Chạy lệnh rebase: git rebase <tên-nhánh-chính>
Lưu ý: Rebase thay đổi lịch sử commit, nên tránh rebase các nhánh đã được chia sẻ với người khác để tránh xung đột. 

2. Câu Lệnh Git Merge
Cú pháp cơ bản:
Bash
# 1. Chuyển sang nhánh nhận thay đổi (ví dụ: main)
git checkout main

# 2. Thực hiện hợp nhất nhánh tính năng vào nhánh hiện tại
git merge <tên_nhánh>
Các biến thể câu lệnh phổ biến:
Fast-forward merge (mặc định nếu đủ điều kiện): Git chỉ cần dịch chuyển con trỏ nhánh hiện tại lên đầu nhánh tính năng nếu không có commit mới nào ở nhánh hiện tại.

Tạo Merge Commit (--no-ff):

Bash
git merge --no-ff <tên_nhánh>
Bắt buộc Git tạo 1 commit merge mới ngay cả khi có thể Fast-forward, giúp lưu lại dấu vết rõ ràng rằng từng có 1 nhánh riêng biệt được merge.

Squash Merge (--squash):

Bash
git merge --squash <tên_nhánh>
Gộp tất cả thay đổi trên nhánh tính năng thành thay đổi chưa commit trên nhánh hiện tại. Sau đó bạn chỉ cần gõ git commit -m "Nội dung commit gộp".

3. Playwright Selectors (Bộ Chọn Trong Playwright)
Playwright khuyến khích sử dụng các locators dựa trên định hướng người dùng (User-facing attributes / Accessibility standards) thay vì CSS/XPath để giúp test ổn định hơn.

A. getByRole
Cách hoạt động: Tìm phần tử dựa trên vai trò ARIA (Accessible Rich Internet Applications) và tên hiển thị/giao diện người dùng có thể truy cập được (accessible name).

Khi nào sử dụng: Đây là ưu tiên số 1 trong Playwright vì nó phản ánh chính xác cách người dùng và trình đọc màn hình tương tác với ứng dụng.

Cú pháp / Ví dụ:
await page.getByRole('button', { name: 'Submit Form' }).click();

B. getByText
Cách hoạt động: Tìm phần tử chứa đúng đoạn văn bản (text) hiển thị trên màn hình.

Lưu ý đặc biệt:

Chuẩn hóa chuỗi (Normalize): Tự động xóa bớt các khoảng trắng dư thừa, xuống dòng trước khi so sánh.

Trường hợp <input type="button"> hoặc <input type="submit">: Playwright sẽ tìm dựa trên thuộc tính value của input chứ không phải text content.

Cú pháp / Ví dụ:

await page.getByText('Welcome back', { exact: true });


C. getByLabel
Cách hoạt động: Tìm kiếm các phần tử điều khiển biểu mẫu (form control như <input>, <select>, <textarea>) thông qua nhãn (<label>) đi kèm.

Khi nào sử dụng: Rất thích hợp khi điền thông tin vào các form đăng ký/đăng nhập.

Cú pháp / Ví dụ:
await page.getByLabel('Username').fill('john_doe');
