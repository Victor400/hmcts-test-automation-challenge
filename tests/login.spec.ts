import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('should log in successfully with valid credentials', async ({ page }) => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    const message = await loginPage.getSuccessMessage();
    expect(message).toContain('You logged into a secure area');
    await expect(page).toHaveURL(/secure/);
  });


});


