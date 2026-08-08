# PLAYWRIGHT TEST HOOKS

## 1. beforeAll

**Ý nghĩa:**  
Chạy duy nhất một lần trước khi tất cả các test case trong file hoặc suite bắt đầu.

**Ứng dụng:**
- Khởi tạo Database connection.
- Setup dữ liệu dùng chung.
- Login một lần cho nhiều test case.
- Chuẩn bị môi trường test.

```ts
test.beforeAll(async () => {
    console.log("Run before all tests");
});
```

---

## 2. beforeEach

**Ý nghĩa:**  
Chạy trước mỗi test case.

**Ứng dụng:**
- Mở trang web.
- Login trước mỗi test.
- Reset dữ liệu.
- Đưa hệ thống về trạng thái ban đầu.

```ts
test.beforeEach(async ({ page }) => {
    await page.goto("https://example.com");
});
```

---

## 3. afterEach

**Ý nghĩa:**  
Chạy sau mỗi test case, bất kể Pass hay Fail.

**Ứng dụng:**
- Logout.
- Xóa dữ liệu test.
- Chụp screenshot khi test fail.
- Dọn dẹp dữ liệu của test case.

```ts
test.afterEach(async () => {
    console.log("Run after each test");
});
```

---

## 4. afterAll

**Ý nghĩa:**  
Chạy duy nhất một lần sau khi tất cả test case hoàn thành.

**Ứng dụng:**
- Đóng Database connection.
- Xóa dữ liệu dùng chung.
- Gửi report.
- Dọn dẹp môi trường test.

```ts
test.afterAll(async () => {
    console.log("Run after all tests");
});
```

# PLAYWRIGHT ASSERTION

## 1. Assertion là gì?

Assertion là câu lệnh dùng để kiểm tra kết quả thực tế có đúng với kết quả mong đợi hay không.

Ví dụ:

* Đăng nhập → Kiểm tra đăng nhập thành công.
* Tạo User → Kiểm tra hiển thị thông báo "New user created".
* Click menu → Kiểm tra điều hướng đúng màn hình.

Import:

```ts
import { test, expect } from '@playwright/test';
```

---

## 2. Generic Assertions

Dùng để kiểm tra giá trị trong JavaScript.

```ts
expect(1 + 2).toBe(3);

expect([1, 2, 3]).toHaveLength(3);

expect("Hello Playwright").toContain("Playwright");

expect({ name: "Hien" }).toEqual({ name: "Hien" });
```

---

## 3. Web-first Assertions

Dùng để kiểm tra UI và có cơ chế **Auto Waiting** (tự động chờ điều kiện thỏa mãn).

```ts
await expect(locator).toBeVisible();
```

Ưu tiên dùng Web-first Assertion thay vì:

```ts
expect(await locator.isVisible()).toBe(true);
```

---

## 4. Các Assertion thường dùng

### State

```ts
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();

await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();

await expect(locator).toBeChecked();

await expect(locator).toBeFocused();
```

### Text

```ts
await expect(locator).toContainText('hanh');

await expect(locator).toHaveText('hanh');

await expect(locator).toHaveText(/hanh/i);
```

Kiểm tra nhiều phần tử:

```ts
await expect(locator).toHaveText([
  'hanh',
  'nguyen'
]);
```

### Attribute

```ts
await expect(locator).toHaveAttribute('href', '/about');

await expect(locator).toHaveClass('active');

await expect(locator).toHaveClass(/btn-primary/);

await expect(locator).toHaveValue('hanh@gmail.com');
```

### Count

```ts
await expect(locator).toHaveCount(5);
```

### Page

```ts
await expect(page).toHaveURL('https://abc.com');

await expect(page).toHaveURL(/dashboard/);

await expect(page).toHaveTitle('My App');

await expect(page).toHaveTitle(/Playwright/i);
```
