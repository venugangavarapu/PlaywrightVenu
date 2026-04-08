import { test, expect } from '@playwright/test';

test('signin to rahul shetty academy', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill username
  await page.locator('#username').fill('rahulshettyacademy');

  // Fill password
  await page.locator('#password').fill('Learning@830$3mK2');

  // Select Admin radio button
  await page.locator('input[value="admin"]').check();

  // Check terms and conditions
  await page.locator('#terms').check();

  // Click Sign In button
  await page.locator('input[value="Sign In"]').click();

  // Wait for navigation or element to appear
  await page.waitForLoadState('networkidle');

  // Assert successful login - check for a specific element or title
  await expect(page).toHaveTitle(/ProtoCommerce/); // Assuming the title after login
});