import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page.js';
import { CoursePage } from '../page-objects/course.page.js';
import { LessonPage } from '../page-objects/lesson.page.js';

test.describe('University Auto-Test Suite - Course Management Flow', () => {
  let loginPage: LoginPage;
  let coursePage: CoursePage;
  let lessonPage: LessonPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    coursePage = new CoursePage(page);
    lessonPage = new LessonPage(page);
    
    // Điều hướng tới trang đăng nhập trước mỗi test case
    await loginPage.goto();
  });

  test('1. Đăng nhập hệ thống thành công (Login Verification)', async () => {
    const username = process.env.PROF_USERNAME || 'prof_username_here';
    const password = process.env.PROF_PASSWORD || 'prof_password_here';

    // Đăng nhập hệ thống
    await loginPage.login(username, password);

    // Xác minh đăng nhập thành công
    await loginPage.verifyLoggedIn();
  });

  test('2. Tạo khóa học và tạo bài học thành công (Create Course and Lesson)', async () => {
    // Đăng nhập trước
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    const courseName = `Khóa học Kiểm thử Tự động - ${Date.now()}`;
    const lessonName = `Bài học 1: Giới thiệu Playwright - ${Date.now()}`;

    // Tạo khóa học mới
    await coursePage.createCourse(courseName);
    await coursePage.verifyCourseCreated(courseName);

    // Tạo bài học mới trong khóa học
    await lessonPage.createLesson(lessonName);
    await lessonPage.verifyLessonCreated(lessonName);
  });

  test('3. Giao bài học cho học sinh thành công (Assign Lesson to Student)', async () => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    // Giả lập đã truy cập vào bài học cần giao
    const studentName = 'Sanity Student';
    await lessonPage.assignLessonToStudent(studentName);
    await lessonPage.verifyLessonAssigned();
  });

  test('4. Tô sáng nội dung bài học thành công (Highlight Lesson Content)', async () => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    // Giả lập bôi đen và tô sáng nội dung bài học
    const highlightText = 'Playwright là công cụ tự động hóa kiểm thử UI mạnh mẽ';
    await lessonPage.highlightContent(highlightText);
    await lessonPage.verifyContentHighlighted(highlightText);
  });

  test('5. AI hỗ trợ học bài thành công (AI-assisted study & response)', async () => {
    await loginPage.login(
      process.env.PROF_USERNAME || 'prof_username_here',
      process.env.PROF_PASSWORD || 'prof_password_here'
    );
    await loginPage.verifyLoggedIn();

    // Gửi câu hỏi cho AI hỗ trợ học tập
    const question = 'Hãy tóm tắt nội dung bài học về kiểm thử giao diện?';
    await lessonPage.askAI(question);
    await lessonPage.verifyAIResponse();
  });
});
