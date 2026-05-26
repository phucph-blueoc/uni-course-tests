import { type Page, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;
  
  // Locators / Các thành phần giao diện
  private usernameInput = () => this.page.locator('input[name="username"], input[type="email"]');
  private passwordInput = () => this.page.locator('input[name="password"]');
  private loginButton = () => this.page.locator('button[type="submit"], button:has-text("Log in"), button:has-text("Đăng nhập")');
  private userProfileMenu = () => this.page.locator('[data-testid="profile-menu"], .profile-menu, button:has-text("Prof"), button:has-text("Stud")');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Điều hướng tới trang đăng nhập
   */
  async goto() {
    await this.page.goto('/login');
  }

  /**
   * Thực hiện hành động Đăng nhập
   * @param username Tên đăng nhập / Email
   * @param password Mật khẩu
   */
  async login(username: string, password: string) {
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }

  /**
   * Xác minh đã đăng nhập thành công
   */
  async verifyLoggedIn() {
    // Chờ menu thông tin người dùng hiển thị
    await expect(this.userProfileMenu().first()).toBeVisible({ timeout: 15000 });
  }
}
