import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page.js';

test.describe('University Auto-Test Suite - Login Flow', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('1. Login to system successfully (Login Verification)', async () => {
    const username = process.env.PROF_USERNAME || 'prof_username_here';
    const password = process.env.PROF_PASSWORD || 'prof_password_here';

    await loginPage.login(username, password);
    await loginPage.verifyLoggedIn();
  });
});
