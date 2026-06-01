import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page.js';
import { CoursePage } from '../page-objects/course.page.js';
import { LessonPage } from '../page-objects/lesson.page.js';
import { loginViaApi, deleteCourseViaApi } from '../helpers/api-helper.js';

test.describe('University Auto-Test Suite - Course Creation', () => {
  let loginPage: LoginPage;
  let coursePage: CoursePage;
  let lessonPage: LessonPage;
  let createdCourseId: number | null = null;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    coursePage = new CoursePage(page);
    lessonPage = new LessonPage(page);
    await loginPage.goto();
  });

  test.afterAll(async () => {
    if (createdCourseId) {
      try {
        const username = process.env.PROF_USERNAME || 'prof_username_here';
        const password = process.env.PROF_PASSWORD || 'prof_password_here';
        const jwt = await loginViaApi(username, password);
        await deleteCourseViaApi(createdCourseId, jwt);
        console.log(`Successfully cleaned up course with ID: ${createdCourseId}`);
      } catch (error) {
        console.error(`Failed to clean up course ${createdCourseId}:`, error);
      } finally {
        createdCourseId = null;
      }
    }
  });

  test('2. Create course and lesson successfully (Create Course and Lesson)', async ({ page }) => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    await page.goto('https://app.tophat.com/e/');

    const courseName = `Automated Testing Course - ${Date.now()}`;
    const lessonName = `Lesson 1: Introduction to Playwright - ${Date.now()}`;

    createdCourseId = await coursePage.createCourse(courseName);
    await coursePage.verifyCourseCreated(courseName);

    await lessonPage.createLesson(lessonName);
    await lessonPage.verifyLessonCreated(lessonName);
  });
});
