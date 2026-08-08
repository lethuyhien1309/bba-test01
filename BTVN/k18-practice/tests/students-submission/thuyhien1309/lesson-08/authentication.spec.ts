import { expect, test } from '@playwright/test';
import { time } from 'console';
test.describe('AUTH-Authentication', async () => {
    test.beforeEach(async ({ page }) => {
        await test.step("Go to page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
            await page.waitForTimeout(1_000);
        });
    });
    test.afterEach(async ({ page }) => {
        await test.step("Go to page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
            await page.waitForTimeout(1_000);
        });
    });
    const user_admin = {
        username: "betterbytes.academy.admin",
        password: "StrongPass@BetterBytesAcademy"
    }
    const user_customer = {
        username: "hienle1",
        password: "1234"
    }
    test("AUTH_001: Login fail", async ({ page }) => {
        await test.step("Input username", async () => {
            await page.locator("//input[@id='user_login']").fill(user_customer.username);
            await page.waitForTimeout(1_000);

        });

        await test.step("Input password", async () => {
            await page.locator("//input[@id='user_pass']").fill(user_customer.password);
            await page.waitForTimeout(1_000);

        });
        await test.step("Click to login button", async () => {
            await page.locator("//input[@id='wp-submit']").click();
            expect(await page.locator("//div[@id='login_error']")).toContainText(`Error: The username ${user_customer.username} is not registered on this site. If you are unsure of your username, try your email address instead.`);
            await page.waitForTimeout(2_000);
        });
    });
    test("AUTH_002: Login success", async ({ page }) => {
        await test.step("Input username", async () => {
            await page.locator("//input[@id='user_login']").fill(user_admin.username);
            await page.waitForTimeout(1_000);

        });

        await test.step("Input password", async () => {
            await page.locator("//input[@id='user_pass']").fill(user_admin.password);
            await page.waitForTimeout(1_000);

        });
        await test.step("Click to login button", async () => {
            await page.locator("//input[@id='wp-submit']").click();
            await expect(page).toHaveURL(/.*wp-admin/);
            await expect(page.locator("//h1")).toHaveText("Dashboard");
            await page.waitForTimeout(1_000);
        });
    });
});
