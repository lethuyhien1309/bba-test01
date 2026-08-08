**1. Function advance**
a. Func expresstion: Định nghĩa func bằng cách gán nó cho 1 biến
b. Lambda function: Cách viết ngắn gọn hơn, sử dụng dấu => (Khuyến khích dùng)
    i. Nếu chỉ có 1 dòng code: const add = (a,b) => a+b
    ii. Nếu không có tham số: const greet = ()
    iii. Nếu chỉ có 1 tham số: Bỏ qua dấu ngoặc tròn: const double = x => x*2
c. Anonymous: Hàm ẩn danh, sử dụng khi dùng 1 lần hoặc hàm callback
    
**2. DOM(Document object model)**
        
1. Cấu trúc: <Thẻ mở Thuộc tính + Giá trị thuộc tính> + Txt </thẻ đóng>
2. Một vài thẻ html thường gặp: material.playwrightvn.com
   1. Thẻ tiêu chuẩn
      1. Thẻ cấu trúc cơ bản
         1. <html>: thẻ gốc
         2. <head>: gồm data: tiêu đề
         3. <body>: nội dung của cả web
         4. <dev>: khối chung
         5. <span>: Định dạng văn bản
         6. <header>, <footer>: 
      2. Thẻ nội dung 
         1. <h1>
         2. <p>
         3. <a>: Thẻ liên kết
         4. <img>
         5. <ul>: Tạo ra danh sách không thứ tự
         6. <ol>: danh sách có thứ tự
   2. Thẻ tự định nghĩa: do lập trình viên/web tự định nghĩa
   
**3. Selector**
1. Các loại selector
Có 3 loại selector
  - XPath
  - CSS selector
  - Playwright selector
- Xpath: dùng được trong nhiều trường hợp, đa dạng
- CSS: Dựa vào thuộc tính css của các phần tử trên trang web,ngắn gon, k linh hoạt như xpath
- Playwright selector: Chỉ dùng riêng cho playwright
3.2 Khi nào dùng gì
- Tuỳ vào dự án dùng gì
3.3 Sử dụng xpath
- có 2 loại
+ Tuyệt đối: 
  + Đi dọc theo cây DOM, bắt đầu bử 1/. Ví dụ: /html/body/div/h1
  + Nhược điểm
    + Rất mất thời gian
    + Khi dev thay đổi vị trí thì k tìm được -> Tính ổn định k cao
+ Tương đối: 
  + tìm dựa vào đặc tính, bắt đầu bởi 2 //
  + Ví dụ: //form[@id = registratinForm"]
  + Vậy nếu có nhiều thẻ có thuộc tính và giá trị giống y hệt nhau thì sao-> bắt vào điều kiện gì nhỉ?
=> Nên dùng xpath tương đối



**4.Playwright basic syntax**
**test*: đơn vị cơ bản nhất để khai báo 1 test
**step**: đơn vị nhỏ hơn test
**navigate**: 
**locate**
**Click**
- Signle Click: .click();
- Double Click: .dbclick();
- Click chuột phải
- Click chuột kem bấm phím khác
- Imput
- Radio/Checkbox
- Select
- Upload file  



