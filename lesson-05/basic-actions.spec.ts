import { test } from '@playwright/test';
test('Basic actions', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto("https://material.playwrightvn.com/");
    });
    await test.step("Step 2", async () => {

    });
    await test.step("Step 3", async () => {

    });
});