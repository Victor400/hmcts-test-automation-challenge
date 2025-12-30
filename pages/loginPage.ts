import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;

  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private messageBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.messageBanner = page.locator('#flash');
  }
}
