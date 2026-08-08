import { expect, test } from '@playwright/test';
test.describe('AUTH-Authentication', async () => {
    const user_admin = {
        username: "betterbytes.academy.admin",
        password: "StrongPass@BetterBytesAcademy"
    };
    const custormer = {
        username: `K101_thuyhien`,
        email: `thuyhien123@gmail.com`,
        website: `https://thuyhien.com`,
        password: `StrongPass123!`,
    };

    test.beforeEach(async ({ page }) => {
        await test.step("Go to page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        });

        await test.step("Input username", async () => {
            await page.locator("//input[@id='user_login']").fill(user_admin.username);
        });

        await test.step("Input password", async () => {
            await page.locator("//input[@id='user_pass']").fill(user_admin.password);
        });

        await test.step("Click to login button", async () => {
            await page.locator("//input[@id='wp-submit']").click();
            await expect(page.locator("//h1[contains(normalize-space(), 'Dashboard')]")).toBeVisible();
            await expect(page).toHaveURL(/.*wp-admin\/$/);
        });
    });

    test("ACC_001:Create account with editor permission ", async ({ page }) => {
        test.setTimeout(120000); // Tăng timeout của test lên 120 giây vì chạy chế độ slowMo làm chậm thao tác
        await test.step('Đi đến trang quản lý user', async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");

            // - Heading "Users" visible
            await expect(page.locator("//h1[@class='wp-heading-inline' and contains(normalize-space(), 'Users')]")).toBeVisible();

            // - Button "Add User" được enable
            await expect(page.locator("//a[@class='page-title-action' and contains(normalize-space(), 'Add User')]")).toBeEnabled();
        });

        await test.step("Click to Add New and create new user", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php");
            await page.fill("//input[@id='user_login']", custormer.username);
            await page.fill("//input[@id='email']", custormer.email);
            await page.fill("//input[@id='first_name']", "K101");
            await page.fill("//input[@id='last_name']", "Thuy Hien");
            await page.fill("//input[@id='url']", custormer.website);

            // Fill password field
            const passInput = page.locator("#pass1-text, #pass1").first();
            await passInput.fill(custormer.password);
            await page.locator("//select[@id='role']").selectOption('editor');

            // Click button tạo user
            await page.locator("//input[@id='createusersub']").click();

            // Kiểm tra thông báo tạo thành công
            await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'New user created.')]")).toBeVisible({ timeout: 10_000 });
        });

        await test.step("Log out and log in with new account", async () => {
            const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
            if (logoutHref) {
                await page.goto(logoutHref);
            } else {
                await page.locator('#wp-admin-bar-logout a').click({ force: true });
            }
            await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });

            const loginForm = page.locator('#loginform');
            await expect(loginForm).toBeVisible({ timeout: 5000 });
            await page.locator("//input[@id='user_login']").fill(custormer.username);
            await page.locator("//input[@id='user_pass']").fill(custormer.password);
            await page.locator("//input[@id='wp-submit']").click({ force: true });
            await expect(page.locator("h1")).toContainText('Profile');
            await expect(page).toHaveURL(/.*wp-admin\/profile\.php/);
            const menu = page.locator('#adminmenu');
            // no show
            await expect(menu.getByText('Appearance')).toHaveCount(0);
            await expect(menu.getByText('Users')).toHaveCount(0);
            await expect(menu.getByText('Plugins')).toHaveCount(0);
            // show
            await expect(menu.getByText('Dashboard')).toBeVisible();
            await expect(menu.getByText('Profile')).toBeVisible();
            await expect(menu.getByText('Posts')).toBeVisible();
            await expect(menu.getByText('Media')).toBeVisible();
            await expect(menu.getByText('Pages')).toBeVisible();
            await expect(menu.getByText('Comments')).toBeVisible();
            await expect(menu.getByText('Tools')).toBeVisible();
        });

        await test.step("Log out and log in as admin to delete the user", async () => {
            // 1. Đăng xuất tài khoản subscriber
            const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
            if (logoutHref) {
                await page.goto(logoutHref);
            } else {
                await page.locator('#wp-admin-bar-logout a').click({ force: true });
            }
            await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });

            // 2. Đăng nhập lại với tài khoản admin
            const loginForm = page.locator('#loginform');
            await expect(loginForm).toBeVisible({ timeout: 5000 });
            await page.locator("//input[@id='user_login']").fill(user_admin.username);
            await page.locator("//input[@id='user_pass']").fill(user_admin.password);
            await page.locator("//input[@id='wp-submit']").click({ force: true });
            await expect(page.locator("//h1[contains(normalize-space(), 'Dashboard')]")).toBeVisible();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
            await page.locator('#user-search-input').fill(custormer.username);
            await page.locator('#user-search-input').press('Enter');
            const userRow = page.locator('table.users tbody tr').filter({ hasText: custormer.username });
            await userRow.hover();
            await userRow.locator('a.submitdelete').click({ force: true });
            await page.locator('//input[@id="submit"]').click({ force: true });
            await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'User deleted.')]")).toBeVisible({ timeout: 10_000 });
            await page.pause();
        });
    });
    test("ACC_002:Create account with subscriber permission ", async ({ page }) => {
        test.setTimeout(120000); // Tăng timeout của test lên 120 giây vì chạy chế độ slowMo làm chậm thao tác
        await test.step('Đi đến trang quản lý user', async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");

            // - Heading "Users" visible
            await expect(page.locator("//h1[@class='wp-heading-inline' and contains(normalize-space(), 'Users')]")).toBeVisible();

            // - Button "Add User" được enable
            await expect(page.locator("//a[@class='page-title-action' and contains(normalize-space(), 'Add User')]")).toBeEnabled();
        });

        await test.step("Click to Add New and create new user", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php");
            await page.fill("//input[@id='user_login']", custormer.username);
            await page.fill("//input[@id='email']", custormer.email);
            await page.fill("//input[@id='first_name']", "K101");
            await page.fill("//input[@id='last_name']", "Thuy Hien");
            await page.fill("//input[@id='url']", custormer.website);

            // Fill password field
            const passInput = page.locator("#pass1-text, #pass1").first();
            await passInput.fill(custormer.password);
            await page.locator("//select[@id='role']").selectOption('subscriber');

            // Click button tạo user
            await page.locator("//input[@id='createusersub']").click();

            // Kiểm tra thông báo tạo thành công
            await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'New user created.')]")).toBeVisible({ timeout: 10_000 });
        });

        await test.step("Log out and log in with new account", async () => {
            const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
            if (logoutHref) {
                await page.goto(logoutHref);
            } else {
                await page.locator('#wp-admin-bar-logout a').click({ force: true });
            }
            await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });

            const loginForm = page.locator('#loginform');
            await expect(loginForm).toBeVisible({ timeout: 5000 });
            await page.locator("//input[@id='user_login']").fill(custormer.username);
            await page.locator("//input[@id='user_pass']").fill(custormer.password);
            await page.locator("//input[@id='wp-submit']").click({ force: true });

            // Đăng nhập thành công và chuyển hướng về trang profile
            await expect(page.locator("h1")).toContainText('Profile');
            await expect(page).toHaveURL(/.*wp-admin\/profile\.php/);

            // Kiểm tra hiển thị các menu:
            // - Dashboard (Hiển thị)
            await expect(page.locator('#menu-dashboard')).toBeVisible();
            const menu = page.locator('#adminmenu');
            // no show
            await expect(menu.getByText('Appearance')).toHaveCount(0);
            await expect(menu.getByText('Users')).toHaveCount(0);
            await expect(menu.getByText('Plugins')).toHaveCount(0);
            await expect(menu.getByText('Tools')).toHaveCount(0);
            await expect(menu.getByText('Comments')).toHaveCount(0);
            await expect(menu.getByText('Pages')).toHaveCount(0);
            await expect(menu.getByText('Media')).toHaveCount(0);
            await expect(menu.getByText('Posts')).toHaveCount(0);
            // show
            await expect(menu.getByText('Dashboard')).toBeVisible();
            await expect(menu.getByText('Profile')).toBeVisible();
        });

        await test.step("Log out and log in as admin to delete the user", async () => {
            // 1. Đăng xuất tài khoản subscriber
            const logoutHref = await page.locator('#wp-admin-bar-logout a').getAttribute('href');
            if (logoutHref) {
                await page.goto(logoutHref);
            } else {
                await page.locator('#wp-admin-bar-logout a').click({ force: true });
            }
            await expect(page).toHaveURL(/.*wp-login\.php.*/, { timeout: 10_000 });

            // 2. Đăng nhập lại với tài khoản admin
            const loginForm = page.locator('#loginform');
            await expect(loginForm).toBeVisible({ timeout: 5000 });
            await page.locator("//input[@id='user_login']").fill(user_admin.username);
            await page.locator("//input[@id='user_pass']").fill(user_admin.password);
            await page.locator("//input[@id='wp-submit']").click({ force: true });
            await expect(page.locator("//h1[contains(normalize-space(), 'Dashboard')]")).toBeVisible();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
            await page.locator('#user-search-input').fill(custormer.username);
            await page.locator('#user-search-input').press('Enter');
            const userRow = page.locator('table.users tbody tr').filter({ hasText: custormer.username });
            await userRow.hover();
            await userRow.locator('a.submitdelete').click({ force: true });
            await page.locator('//input[@id="submit"]').click({ force: true });
            await expect(page.locator("//div[@id='message']//p[contains(normalize-space(), 'User deleted.')]")).toBeVisible({ timeout: 10_000 });
            await page.pause();
        });
    });
});
