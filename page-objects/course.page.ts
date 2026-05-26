import { type Page, expect } from '@playwright/test';

export class CoursePage {
  private page: Page;

  // Locators / Các thành phần giao diện
  private createCourseBtn = () => this.page.locator('button:has-text("Create Course"), button:has-text("Tạo khóa học")');
  private courseNameInput = () => this.page.locator('input[placeholder*="Course Name"], input[name="courseName"]');
  private submitCourseBtn = () => this.page.locator('button[type="submit"], button:has-text("Save"), button:has-text("Lưu")');
  private courseHeader = (courseName: string) => this.page.locator(`h1:has-text("${courseName}"), h2:has-text("${courseName}")`);

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Tạo khóa học mới
   * @param courseName Tên khóa học
   */
  async createCourse(courseName: string) {
    await this.createCourseBtn().click();
    await this.courseNameInput().fill(courseName);
    await this.submitCourseBtn().click();
  }

  /**
   * Xác minh khóa học đã được tạo thành công
   * @param courseName Tên khóa học
   */
  async verifyCourseCreated(courseName: string) {
    await expect(this.courseHeader(courseName).first()).toBeVisible({ timeout: 10000 });
  }
}
