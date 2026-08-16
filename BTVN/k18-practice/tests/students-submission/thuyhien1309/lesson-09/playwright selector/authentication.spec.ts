import { expect, test } from '@playwright/test';

test.describe('AUTH-Authentication', () => {
    test.beforeEach(async ({ page }) => {
        await test.step("Go to login page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        });
    });

    const user_admin = {
        username: "betterbytes.academy.admin",
        password: "StrongPass@BetterBytesAcademy"
    };

    const user_customer = {
        username: "hienle1",
        password: "1234"
    };

    test("AUTH_001: Login fail", async ({ page }) => {
        await test.step("Input username", async () => {
            await page.getByLabel("Username or Email Address").fill(user_customer.username);
        });

        await test.step("Input password", async () => {
            await page.getByLabel('Password', { exact: true }).fill(user_customer.password);
        });

        await test.step("Click to login button and verify error", async () => {
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page.locator("#login_error")).toContainText(
                `Error: The username ${user_customer.username} is not registered on this site.`
            );
        });
    });

    test("AUTH_002: Login success", async ({ page }) => {
        await test.step("Input username", async () => {
            await page.getByLabel("Username or Email Address").fill(user_admin.username);
        });

        await test.step("Input password", async () => {
            await page.getByLabel('Password', { exact: true }).fill(user_admin.password);
        });

        await test.step("Click to login button and verify dashboard", async () => {
            await page.getByRole('button', { name: 'Log In' }).click();
            
            await expect(page).toHaveURL(/.*wp-admin/);
            await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
        });
    });
});