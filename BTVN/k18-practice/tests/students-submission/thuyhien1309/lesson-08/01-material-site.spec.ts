import { test } from '@playwright/test';

test.describe('Material site', async () => {
  // test.beforeAll(async ({page}) => {
  //   await page.goto("https://material.playwrightvn.com/");
  // });
  test.beforeEach(async ({ page }) => {
    await test.step("Go to material page", async () => {
      await page.goto("https://material.playwrightvn.com/");
    });
  });
  test.afterEach(async ({ page }) => {
    await test.step("Go to google page", async () => {
      await page.goto("https://google.com");
    });
  });
  test.afterAll(async () => {
    console.log("All tests are done");
  });
  test("User registration page", async ({ page }) => {
    await test.step("Click to User registration page", async () => {
      await page.locator("//a[@href='01-xpath-register-page.html']").click();
    });
  });
  test("Product page", async ({ page }) => {
    await test.step("Click to button", async () => {
      await page.locator("a[href='01-xpath-register-page.html']").click();
    });
  });
});
