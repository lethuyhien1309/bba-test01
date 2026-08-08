import { test, expect } from '@playwright/test';
test("Demo expect", async () => {
    expect(1 + 2).toEqual(3);
    const arr = [1, 2, 3];
    expect(arr).toHaveLength(3);
    const str = "hello Vietnam";
    expect(str).toContain("nam");
});
test("Material page", async ({ page }) => {
    await page.goto("https://material.playwrightvn.com");
    const title = await page.title();
    expect(title).toContain("Playwright Việt Nam");

});
test("Material page no", async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
    const isVisible = await page.locator("//button[@type='submit']").isVisible();
    expect(isVisible).toEqual(true);

});