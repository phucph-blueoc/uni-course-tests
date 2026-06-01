import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page.js';
import { CoursePage } from '../page-objects/course.page.js';
import { LessonPage } from '../page-objects/lesson.page.js';
import { loginViaApi, deleteCourseViaApi } from '../helpers/api-helper.js';

test.describe('University Auto-Test Suite - Lesson Assignment', () => {
  let createdCourseId: number | null = null;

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

  test('3. Assign lesson to student successfully (Assign Lesson to Student)', async ({ browser }) => {
    // 1. Professor Session - Create course and lesson first so student can join it
    const profContext = await browser.newContext();
    const profPage = await profContext.newPage();
    const profLoginPage = new LoginPage(profPage);
    const profCoursePage = new CoursePage(profPage);
    const profLessonPage = new LessonPage(profPage);

    const profUsername = process.env.PROF_USERNAME || 'prof_username_here';
    const profPassword = process.env.PROF_PASSWORD || 'prof_password_here';

    await profLoginPage.goto();
    await profLoginPage.login(profUsername, profPassword);
    await profLoginPage.verifyLoggedIn();

    await profPage.goto('https://app.tophat.com/e/');

    const courseName = `Automated Testing Course - ${Date.now()}`;
    const lessonName = `Lesson 1: Introduction to Playwright - ${Date.now()}`;
    const joinCode = `CS-${Math.floor(1000 + Math.random() * 9000)}`;

    createdCourseId = await profCoursePage.createCourse(courseName, undefined, undefined, undefined, joinCode);
    await profCoursePage.verifyCourseCreated(courseName);

    await profLessonPage.createLesson(lessonName);
    await profLessonPage.verifyLessonCreated(lessonName);

    // 2. Student Session - Join the course
    const studentContext = await browser.newContext();
    const studentPage = await studentContext.newPage();
    const studentLoginPage = new LoginPage(studentPage);
    const studentCoursePage = new CoursePage(studentPage);

    const studentUsername = process.env.STUD_USERNAME || 'stud_username_here';
    const studentPassword = process.env.STUD_PASSWORD || 'stud_password_here';

    await studentLoginPage.goto();
    await studentLoginPage.login(studentUsername, studentPassword);
    await studentLoginPage.verifyLoggedIn();

    // After login, go to list course page
    await studentPage.goto('https://app.tophat.com/e/');

    // Click join course button, fill course join code, select course, and click join modal button
    await studentCoursePage.joinCourse(joinCode);

    // Use verify enter course as professor do
    await studentCoursePage.verifyCourseCreated(courseName);

    // 3. Professor Session - Assign the lesson
    // (Professor page is already on the lesson page, so we can directly assign the lesson)
    await profLessonPage.assignLessonToStudent(lessonName);
    await profLessonPage.verifyLessonAssigned();

    await studentContext.close();
    await profContext.close();
  });
});
