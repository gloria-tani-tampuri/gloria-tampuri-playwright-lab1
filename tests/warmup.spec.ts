import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Warm-up Tests', () => {
  
  test('TC_W001: Launch Sauce Demo and validate title', async ({ page }) => {
    // Navigate to Sauce Demo
    await page.goto('https://www.saucedemo.com');
    
    // Validate page title
    await expect(page).toHaveTitle(/Swag Labs/);
    
    // Verify login form is visible
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('TC_W002: Perform valid login and verify redirection', async ({ page }) => {
    // Navigate to Sauce Demo
    await page.goto('https://www.saucedemo.com');
    
    // Perform login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    // Verify redirection to products page
    await expect(page).toHaveURL(/inventory.html/);
    
    // Verify products page loaded
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC_W003: Verify page elements are present', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    
    // Check for all login page elements
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(page.locator('.login_credentials')).toBeVisible();
    await expect(page.locator('.login_password')).toBeVisible();
  });
});