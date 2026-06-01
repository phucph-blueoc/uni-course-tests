import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page.js';
import { LessonPage } from '../page-objects/lesson.page.js';

test.describe('University Auto-Test Suite - Lesson Interaction', () => {
  let loginPage: LoginPage;
  let lessonPage: LessonPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    lessonPage = new LessonPage(page);
    await loginPage.goto();
  });

  test('4. Highlight lesson content successfully (Highlight Lesson Content)', async () => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    const highlightText = 'Playwright is a powerful UI test automation tool';
    await lessonPage.highlightContent(highlightText);
    await lessonPage.verifyContentHighlighted(highlightText);
  });

  test('5. AI-assisted study successfully (AI-assisted study & response)', async () => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    const question = 'Summarize the lesson content about UI testing?';
    await lessonPage.askAI(question);
    await lessonPage.verifyAIResponse();
  });
});
