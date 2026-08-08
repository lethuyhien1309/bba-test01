# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: students-submission/thuyhien1309/lesson-08/account.spec.ts >> AUTH-Authentication >> ACC_001:Create account with editor permission 
- Location: tests/students-submission/thuyhien1309/lesson-08/account.spec.ts:29:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//h1[@class=\'wp-heading-inline\' and contains(normalize-space(), \'Users\')]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('//h1[@class=\'wp-heading-inline\' and contains(normalize-space(), \'Users\')]')

```

```yaml
- heading "Log In" [level=1]
- link "Powered by WordPress":
  - /url: https://wordpress.org/
- paragraph:
  - text: Username or Email Address
  - textbox "Username or Email Address"
- text: Password
- textbox "Password"
- button "Show password"
- paragraph:
  - checkbox "Remember Me"
  - text: Remember Me
- paragraph:
  - button "Log In"
- paragraph:
  - link "Lost your password?":
    - /url: https://pw-practice-dev.playwrightvn.com/wp-login.php?action=lostpassword
- paragraph:
  - link "← Go to Playwright practice site – Dev environment":
    - /url: https://pw-practice-dev.playwrightvn.com/
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | 
  3   | test.describe('AUTH-Authentication', async () => {
  4   |     const user_admin = {
  5   |         username: "betterbytes.academy.admin",
  6   |         password: "StrongPass@BetterBytesAcademy"
  7   |     };
  8   | 
  9   |     test.beforeEach(async ({ page }) => {
  10  |         await test.step("Go to page", async () => {
  11  |             await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
  12  |         });
  13  | 
  14  |         await test.step("Input username", async () => {
  15  |             await page.locator("//input[@id='user_login']").fill(user_admin.username);
  16  |         });
  17  | 
  18  |         await test.step("Input password", async () => {
  19  |             await page.locator("//input[@id='user_pass']").fill(user_admin.password);
  20  |         });
  21  | 
  22  |         await test.step("Click to login button", async () => {
  23  |             await page.locator("//input[@id='wp-submit']").click();
  24  |             await expect(page.locator("//h1[contains(normalize-space(), 'Dashboard')]")).toBeVisible();
  25  |             await expect(page).toHaveURL(/.*wp-admin\/$/);
  26  |         });
  27  |     });
  28  | 
  29  |     test("ACC_001:Create account with editor permission ", async ({ page }, testInfo) => {
  30  |         test.setTimeout(120000); // Tăng timeout của test lên 120 giây vì chạy chế độ slowMo làm chậm thao tác
  31  | 
  32  |         // Tạo thông tin khách hàng động riêng biệt cho mỗi test để chạy song song (Parallel) không bị trùng tài khoản
  33  |         const randomSuffix = `${Date.now()}_${testInfo.workerIndex}`;
  34  |         const custormer = {
  35  |             username: `K101_thuyhien_editor_${randomSuffix}`,
  36  |             email: `thuyhien_editor_${randomSuffix}@gmail.com`,
  37  |             website: `https://thuyhien_${randomSuffix}.com`,
  38  |             password: `StrongPass123!`,
  39  |         };
  40  | 
  41  |         await test.step('Đi đến trang quản lý user', async () => {
  42  |             await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
  43  | 
  44  |             // - Heading "Users" visible
> 45  |             await expect(page.locator("//h1[@class='wp-heading-inline' and contains(normalize-space(), 'Users')]")).toBeVisible();
      |                                                                                                                     ^ Error: expect(locator).toBeVisible() failed
  46  | 
  47  |             // - Button "Add User" được enable
  48  |             await expect(page.locator("//a[@class='page-title-action' and contains(normalize-space(), 'Add User')]")).toBeEnabled();
  49  |         });
  50  | 
  51  |         await test.step("Click to Add New and create new user", async () => {
  52  |             await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php");
  53  |             await page.fill("//input[@id='user_login']", custormer.username);
  54  |             await page.fill("//input[@id='email']", custormer.email);
  55  |             await page.fill("//input[@id='first_name']", "K101");
  56  |             await page.fill("//input[@id='last_name']", "Thuy Hien");
  57  |             await page.fill("//input[@id='url']", custormer.website);
  58  | 
  59  |             // Fill password field
  60  |             const passInput = page.locator("#pass1-text, #pass1").first();
  61  |             await passInput.fill(custormer.password);
  62  |             await page.locator("//select[@id='role']").selectOption('editor');
  63  | 
  64  |             // Click button tạo user
  65  |             await page.locator("//input[@id='createusersub']").click();
  66  | 
  67  |             // Kiểm tra thông báo tạo thành công
  68  |             await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'New user created.')]")).toBeVisible({ timeout: 10_000 });
  69  |         });
  70  | 
  71  |         await test.step("Log out and log in with new account", async () => {
  72  |             const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
  73  |             if (logoutHref) {
  74  |                 await page.goto(logoutHref);
  75  |             } else {
  76  |                 await page.locator('#wp-admin-bar-logout a').click({ force: true });
  77  |             }
  78  |             await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });
  79  | 
  80  |             const loginForm = page.locator('#loginform');
  81  |             await expect(loginForm).toBeVisible({ timeout: 5000 });
  82  |             await page.locator("//input[@id='user_login']").fill(custormer.username);
  83  |             await page.locator("//input[@id='user_pass']").fill(custormer.password);
  84  |             await page.locator("//input[@id='wp-submit']").click({ force: true });
  85  | 
  86  |             // Đăng nhập thành công và chuyển hướng về trang profile
  87  |             await expect(page.locator("h1")).toContainText('Profile');
  88  |             await expect(page).toHaveURL(/.*wp-admin\/profile\.php/);
  89  | 
  90  |             // Kiểm tra hiển thị các menu:
  91  |             await expect(page.locator('#menu-dashboard')).toBeVisible();
  92  |             await expect(page.locator('#menu-users')).toContainText('Profile');
  93  |             await expect(page.locator('#menu-posts')).toContainText('Posts');
  94  |             await expect(page.locator('#menu-media')).toContainText('Media');
  95  |             await expect(page.locator('#menu-pages')).toContainText('Pages');
  96  |             await expect(page.locator('#menu-comments')).toContainText('Comments');
  97  |             await expect(page.locator('#menu-tools')).toContainText('Tools');
  98  | 
  99  |             // Kiểm tra KHÔNG hiển thị các menu khác:
  100 |             await expect(page.locator('#menu-appearance')).toBeHidden();
  101 |             await expect(page.locator('#menu-users')).not.toContainText('Users');
  102 |             await expect(page.locator('#menu-plugins')).toBeHidden();
  103 |         });
  104 | 
  105 |         await test.step("Log out and log in as admin to delete the user", async () => {
  106 |             // 1. Đăng xuất tài khoản subscriber
  107 |             const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
  108 |             if (logoutHref) {
  109 |                 await page.goto(logoutHref);
  110 |             } else {
  111 |                 await page.locator('#wp-admin-bar-logout a').click({ force: true });
  112 |             }
  113 |             await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });
  114 | 
  115 |             // 2. Đăng nhập lại với tài khoản admin
  116 |             const loginForm = page.locator('#loginform');
  117 |             await expect(loginForm).toBeVisible({ timeout: 5000 });
  118 |             await page.locator("//input[@id='user_login']").fill(user_admin.username);
  119 |             await page.locator("//input[@id='user_pass']").fill(user_admin.password);
  120 |             await page.locator("//input[@id='wp-submit']").click({ force: true });
  121 |             await expect(page.locator("//h1[contains(normalize-space(), 'Dashboard')]")).toBeVisible();
  122 | 
  123 |             await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
  124 |             await page.locator('#user-search-input').fill(custormer.username);
  125 |             await page.locator('#user-search-input').press('Enter');
  126 |             await page.waitForURL(/.*users\.php\?s=.*/);
  127 | 
  128 |             const userRow = page.locator('table.users tbody tr').filter({ hasText: custormer.username });
  129 |             await expect(userRow).toBeVisible({ timeout: 10_000 });
  130 |             await userRow.hover();
  131 |             await userRow.locator('a.submitdelete').click({ force: true });
  132 | 
  133 |             await page.waitForURL(/.*users\.php\?action=delete.*/);
  134 |             await page.locator('//input[@id="submit"]').click({ force: true });
  135 |             await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'User deleted.')]")).toBeVisible({ timeout: 10_000 });
  136 |         });
  137 |     });
  138 | 
  139 |     test("ACC_002:Create account with subscriber permission ", async ({ page }, testInfo) => {
  140 |         test.setTimeout(120000); // Tăng timeout của test lên 120 giây vì chạy chế độ slowMo làm chậm thao tác
  141 | 
  142 |         // Tạo thông tin khách hàng động riêng biệt cho mỗi test để chạy song song (Parallel) không bị trùng tài khoản
  143 |         const randomSuffix = `${Date.now()}_${testInfo.workerIndex}`;
  144 |         const custormer = {
  145 |             username: `K101_thuyhien_sub_${randomSuffix}`,
```