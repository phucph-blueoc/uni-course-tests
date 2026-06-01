import { type Page, expect } from '@playwright/test';
import { testData } from '../data/test-data.js';

export class CoursePage {
  private page: Page;

  // UI Locators
  private createCourseBtn = () => this.page.locator('button:has-text("Create Course")');
  private courseNameInput = () => this.page.locator('#courseName');
  private startDateInput = () => this.page.locator('#course_start');
  private endDateInput = () => this.page.locator('#course_end');
  private subjectInput = () => this.page.locator('#subject');
  private courseCodeInput = () => this.page.locator('#courseCode');
  private submitCourseBtn = () => this.page.locator('#course-create-submit-button');
  private courseBreadcrumb = (courseName: string) =>
    this.page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .locator('li, [aria-current="location"]')
      .filter({ hasText: courseName });

  private joinCourseBtn = () => this.page.locator('[data-click-id="course action button"]');
  private searchCourseInput = () => this.page.locator('input[placeholder="Search for your course or professor"]');
  private selectCourseLi = () => this.page.locator('[data-click-id="select-course-0"]');
  private joinModalBtn = () => this.page.locator('[data-click-id="join-course-modal-join-btn"]');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Student joins a course using a course join code
   * @param joinCode Course join code
   */
  async joinCourse(joinCode: string) {
    await this.joinCourseBtn().click();
    await this.searchCourseInput().fill(joinCode);
    await this.selectCourseLi().click();
    await this.joinModalBtn().click();
  }

  /**
   * Create a new course
   * @param courseName Course name
   * @param startDate Start date
   * @param endDate End date
   * @param subject Subject
   * @param courseCode Course code
   */
  async createCourse(
    courseName: string,
    startDate: string = testData.course.startDate,
    endDate: string = testData.course.endDate,
    subject: string = testData.course.subject,
    courseCode: string = `${testData.course.courseCodePrefix}${Math.floor(Math.random() * 10000)}`
  ): Promise<number | null> {
    await this.createCourseBtn().click();
    await this.courseNameInput().fill(courseName);
    await this.startDateInput().fill(startDate);
    await this.endDateInput().fill(endDate);
    await this.subjectInput().fill(subject);
    await this.courseCodeInput().fill(courseCode);
    await this.submitCourseBtn().click();

    try {
      await this.page.waitForURL(/\/e\/\d+/, { timeout: 10000 });
      const url = this.page.url();
      const match = url.match(/\/e\/(\d+)/);
      if (match) {
        return parseInt(match[1], 10);
      }
    } catch (e) {
      console.warn("Failed to wait for course URL or extract course ID:", e);
    }
    return null;
  }

  /**
   * Verify course was successfully created
   * @param courseName Course name
   */
  async verifyCourseCreated(courseName: string) {
    await expect(this.courseBreadcrumb(courseName).first()).toBeVisible({ timeout: 10000 });
  }
}
