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


    test('should show error for invalid username', async () => {
        await loginPage.login('invalidUser', 'SuperSecretPassword!');

        const message = await loginPage.getErrorMessage();
        expect(message).toContain('Your username is invalid');
    });

    test('should show error for invalid password', async () => {
        await loginPage.login('tomsmith', 'WrongPassword');

        const message = await loginPage.getErrorMessage();
        expect(message).toContain('Your password is invalid');
    });

});


