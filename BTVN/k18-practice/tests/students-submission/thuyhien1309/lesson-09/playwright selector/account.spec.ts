import { expect, test } from '@playwright/test';

test.describe('AUTH-Authentication', () => {
    const user_admin = {
        username: "betterbytes.academy.admin",
        password: "StrongPass@BetterBytesAcademy"
    };

    const createTestUser = () => {
        const timestamp = Date.now();
        return {
            username: `K101_thuyhien_${timestamp}`,
            email: `thuyhien_${timestamp}@gmail.com`,
            website: `https://thuyhien.com`,
            password: `StrongPass123!`,
        };
    };

    test.beforeEach(async ({ page }) => {
        await test.step("Go to page & Login as Admin", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
            await page.getByLabel(/Username or Email Address/i).fill(user_admin.username);
            await page.getByRole('textbox', { name: /Password/i }).fill(user_admin.password);
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/.*wp-admin\/$/);
        });
    });

    test("ACC_001: Create account with editor permission", async ({ page }) => {
        test.setTimeout(120000);
        const customer = createTestUser();

        await test.step('Đi đến trang quản lý user', async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");

            // Heading "Users"
            await expect(page.getByRole('heading', { level: 1, name: 'Users' })).toBeVisible();

            // Button "Add User"
            //await expect(page.getByRole('link', { name: 'Add User', exact: true })).toBeEnabled();
            await expect(page.locator('#wpbody-content').getByRole('link', { name: 'Add User' })).toBeEnabled();
        });

        await test.step("Click to Add New and create new user", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php");
            await page.getByLabel('Username (required)').fill(customer.username);
            await page.getByLabel('Email (required)').fill(customer.email);
            await page.getByLabel('First Name').fill("K101");
            await page.getByLabel('Last Name').fill("Thuy Hien");
            await page.getByLabel('Website').fill(customer.website);

            // Điền Password
            const passInput = page.locator("#pass1-text, #pass1").first();
            await passInput.fill(customer.password);

            // Chọn Role
            await page.getByLabel('Role').selectOption('editor');

            // Click button tạo user
            await page.getByRole('button', { name: 'Add User' }).click();

            // Kiểm tra thông báo tạo thành công
            await expect(page.getByText('New user created.')).toBeVisible({ timeout: 10_000 });
        });

        await test.step("Log out and log in with new account", async () => {
            await page.context().clearCookies();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-login.php");

            await page.getByLabel(/Username or Email Address/i).fill(customer.username);
            await page.getByRole('textbox', { name: /Password/i }).fill(customer.password);
            await page.getByRole('button', { name: 'Log In' }).click();

            await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/.*wp-admin\/$/);
            //await expect(page).toHaveURL(/.*wp-admin\/profile\.php/);

            const menu = page.getByRole('navigation', { name: 'Main menu' });

            // Menu KHÔNG hiển thị đối với Editor
            await expect(menu.getByRole('link', { name: 'Appearance' })).not.toBeVisible();
            await expect(menu.getByRole('link', { name: 'Users' })).not.toBeVisible();
            await expect(menu.getByRole('link', { name: 'Plugins' })).not.toBeVisible();

            // Menu HIỂN THỊ đối với Editor
            await expect(menu.getByRole('link', { name: 'Dashboard' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Profile' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Posts', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Media', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Pages', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Comments' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Tools' })).toBeVisible();
        });

        await test.step("Log out and log in as admin to delete the user", async () => {
            await page.context().clearCookies();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-login.php");

            await page.getByLabel(/Username or Email Address/i).fill(user_admin.username);
            await page.getByRole('textbox', { name: /Password/i }).fill(user_admin.password);
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
            await page.getByLabel('Search Users:').fill(customer.username);
            await page.getByRole('button', { name: 'Search Users' }).click();
            const userRow = page.getByRole('row', { name: customer.username });
            await userRow.hover();
            await userRow.locator('a.submitdelete').click({ force: true });
            await page.getByLabel('Delete all content.').check();
            await page.getByRole('button', { name: 'Confirm Deletion' }).click();
            await expect(page.getByText(/User deleted/i)).toBeVisible({ timeout: 10_000 });
        });
    });

    test("ACC_002: Create account with subscriber permission", async ({ page }) => {
        test.setTimeout(120000);
        const customer = createTestUser();

        await test.step('Đi đến trang quản lý user', async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");

            await expect(page.getByRole('heading', { level: 1, name: 'Users' })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Add User', exact: true })).toBeEnabled();
        });
        await test.step("Click to Add New and create new user", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php");
            await page.getByLabel('Username (required)').fill(customer.username);
            await page.getByLabel('Email (required)').fill(customer.email);
            await page.getByLabel('First Name').fill("K101");
            await page.getByLabel('Last Name').fill("Thuy Hien");
            await page.getByLabel('Website').fill(customer.website);

            // Điền Password
            const passInput = page.locator("#pass1-text, #pass1").first();
            await passInput.fill(customer.password);

            // Chọn Role
            await page.getByLabel('Role').selectOption('subscriber');

            // Click button tạo user
            await page.getByRole('button', { name: 'Add User' }).click();

            // Kiểm tra thông báo tạo thành công
            await expect(page.getByText('New user created.')).toBeVisible({ timeout: 10_000 });
        });

        await test.step("Log out and log in with new account", async () => {
            await page.context().clearCookies();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-login.php");

            await page.getByLabel(/Username or Email Address/i).fill(customer.username);
            await page.getByRole('textbox', { name: /Password/i }).fill(customer.password);
            await page.getByRole('button', { name: 'Log In' }).click();

            await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
            await expect(page).toHaveURL(/.*wp-admin\/$/);
            //await expect(page).toHaveURL(/.*wp-admin\/profile\.php/);

            const menu = page.getByRole('navigation', { name: 'Main menu' });

            // Menu KHÔNG hiển thị đối với Editor
            await expect(menu.getByRole('link', { name: 'Appearance' })).not.toBeVisible();
            await expect(menu.getByRole('link', { name: 'Users' })).not.toBeVisible();
            await expect(menu.getByRole('link', { name: 'Plugins' })).not.toBeVisible();

            // Menu HIỂN THỊ đối với Editor
            await expect(menu.getByRole('link', { name: 'Dashboard' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Profile' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Posts', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Media', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Pages', exact: true })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Comments' })).toBeVisible();
            await expect(menu.getByRole('link', { name: 'Tools' })).toBeVisible();
        });

        await test.step("Log out and log in as admin to delete the user", async () => {
            await page.context().clearCookies();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-login.php");

            await page.getByLabel(/Username or Email Address/i).fill(user_admin.username);
            await page.getByRole('textbox', { name: /Password/i }).fill(user_admin.password);
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin/users.php");
            await page.getByLabel('Search Users:').fill(customer.username);
            await page.getByRole('button', { name: 'Search Users' }).click();
            const userRow = page.getByRole('row', { name: customer.username });
            await userRow.hover();
            await userRow.locator('a.submitdelete').click({ force: true });
            await page.getByLabel('Delete all content.').check();
            await page.getByRole('button', { name: 'Confirm Deletion' }).click();
            await expect(page.getByText(/User deleted/i)).toBeVisible({ timeout: 10_000 });
        });

    }); 
}); 