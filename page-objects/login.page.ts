import { type Page, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;

  // UI Locators
  private usernameInput = () => this.page.locator('input[name="username"], input[type="email"]');
  private passwordInput = () => this.page.locator('input[name="password"]');
  private loginButton = () => this.page.locator('button[type="submit"], button:has-text("Log in")');
  private universityNotListedButton = () => this.page.locator('[data-click-id="my university is not listed"]');
  private userProfileMenu = () => this.page.locator('[data-click-id="user-menu"], .profile-menu, button:has-text("Prof"), button:has-text("Stud")');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the login page
   */
  async goto() {
    await this.page.goto('/login');
  }

  /**
   * Perform login action
   * @param username Username / Email
   * @param password Password
   */
  async login(username: string, password: string) {
    await this.universityNotListedButton().click();
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }

  /**
   * Verify login is successful
   */
  async verifyLoggedIn() {
    // Wait for the user profile menu to be displayed
    await expect(this.userProfileMenu().first()).toBeVisible({ timeout: 15000 });
  }
}
