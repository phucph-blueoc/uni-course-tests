import { type Page, expect } from '@playwright/test';

export class LessonPage {
  private page: Page;

  // Locators / Các thành phần giao diện
  private createLessonBtn = () => this.page.locator('button:has-text("Create Lesson"), button:has-text("Tạo bài học")');
  private lessonNameInput = () => this.page.locator('input[placeholder*="Lesson Name"], input[name="lessonName"]');
  private submitLessonBtn = () => this.page.locator('button:has-text("Save"), button:has-text("Lưu"), button[type="submit"]');
  private lessonItem = (lessonName: string) => this.page.locator(`.lesson-item:has-text("${lessonName}"), .tree-item:has-text("${lessonName}")`);

  // Assign Locators
  private assignBtn = () => this.page.locator('button:has-text("Assign"), button:has-text("Giao bài")');
  private studentSelect = () => this.page.locator('select[name="studentId"], .student-select');
  private confirmAssignBtn = () => this.page.locator('button:has-text("Confirm"), button:has-text("Xác nhận")');
  private assignedLabel = () => this.page.locator('.status-assigned, :has-text("Assigned"), :has-text("Đã giao")');

  // Highlight Locators
  private lessonContentText = () => this.page.locator('.lesson-content, .content-editor');
  private highlightToolBtn = () => this.page.locator('button[title*="Highlight"], button:has-text("Tô sáng"), .btn-highlight');
  private highlightedTextSpan = (text: string) => this.page.locator(`mark:has-text("${text}"), span.highlighted:has-text("${text}")`);

  // AI Assistant Locators
  private aiSidepanelBtn = () => this.page.locator('button:has-text("Ask AI"), button:has-text("AI hỗ trợ")');
  private aiInput = () => this.page.locator('textarea[placeholder*="Ask AI"], .ai-input');
  private aiSubmitBtn = () => this.page.locator('.ai-submit, button:has-text("Send"), button:has-text("Gửi")');
  private aiResponse = () => this.page.locator('.ai-response, .ai-message-bubble');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Tạo bài học mới
   * @param lessonName Tên bài học
   */
  async createLesson(lessonName: string) {
    await this.createLessonBtn().click();
    await this.lessonNameInput().fill(lessonName);
    await this.submitLessonBtn().click();
  }

  /**
   * Xác minh bài học đã được tạo thành công
   */
  async verifyLessonCreated(lessonName: string) {
    await expect(this.lessonItem(lessonName).first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Giao bài học cho học sinh
   * @param studentName Tên hoặc ID học sinh
   */
  async assignLessonToStudent(studentName: string) {
    await this.assignBtn().click();
    await this.studentSelect().selectOption({ label: studentName });
    await this.confirmAssignBtn().click();
  }

  /**
   * Xác minh bài học đã được giao thành công
   */
  async verifyLessonAssigned() {
    await expect(this.assignedLabel().first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Tô sáng (highlight) một đoạn văn bản trong bài học
   * @param text Đoạn văn bản cần tô sáng
   */
  async highlightContent(text: string) {
    // Để mô phỏng bôi đen text trong môi trường kiểm thử tự động:
    // Click vào vùng nội dung bài học, chọn text và click nút highlight
    await this.lessonContentText().click();
    await this.page.evaluate((targetText) => {
      // Giả lập bôi đen văn bản phía client
      const element = document.querySelector('.lesson-content, .content-editor');
      if (element) {
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(element);
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    }, text);
    await this.highlightToolBtn().click();
  }

  /**
   * Xác minh văn bản được tô sáng thành công
   */
  async verifyContentHighlighted(text: string) {
    await expect(this.highlightedTextSpan(text).first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Đặt câu hỏi cho AI hỗ trợ học tập
   * @param question Câu hỏi cần trợ giúp
   */
  async askAI(question: string) {
    await this.aiSidepanelBtn().click();
    await this.aiInput().fill(question);
    await this.aiSubmitBtn().click();
  }

  /**
   * Xác minh AI phản hồi thành công
   */
  async verifyAIResponse() {
    await expect(this.aiResponse().first()).toBeVisible({ timeout: 15000 });
  }
}
