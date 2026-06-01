import { type Page, expect } from '@playwright/test';

export class LessonPage {
  private page: Page;

  // UI Locators
  private createLessonBtn = () => this.page.locator('button[data-click-id="add to course"]');
  private addToCourseBtn = () => this.page.locator('#add-to-course-button_11');
  private openRenameDialogBtn = () => this.page.locator('button:has([data-testid="PagesIcon"]), button:has([data-click-id="PagesIcon"])');
  private lessonNameInput = () => this.page.locator('input[placeholder="Enter page title"]');
  private saveLessonBtn = () => this.page.locator('[data-click-id="modal save button"]');
  private saveEditorBtn = () => this.page.locator('button[aria-label="Save button"]');
  private closeEditorBtn = () => this.page.getByRole('button', { name: 'Close editor' });
  private lessonItem = (lessonName: string) => this.page.locator(
    `[class*="TreeItemTitleBase"]:has-text("${lessonName}"), .lesson-item:has-text("${lessonName}"), .tree-item:has-text("${lessonName}")`
  );

  // Assign Locators
  private instructorTreeItem = (lessonName: string) => this.page.locator(
    `[class*="InstructorTreeItemstyles__InnerInstructorTreeItemContainer"]:has-text("${lessonName}")`
  );
  private assignModuleItemBtn = () => this.page.locator('[data-click-id="assign module item"]');
  private assignPopoverSubmitBtn = () => this.page.locator('[data-click-id="assign popover submit button"]');
  private unassignModuleItemBtn = () => this.page.locator('[data-click-id="unassign module item"]');

  // Highlight Locators
  private lessonContentText = () => this.page.locator('.lesson-content, .content-editor');
  private highlightToolBtn = () => this.page.locator('button[title*="Highlight"], .btn-highlight');
  private highlightedTextSpan = (text: string) => this.page.locator(`mark:has-text("${text}"), span.highlighted:has-text("${text}")`);

  // AI Assistant Locators
  private aiSidepanelBtn = () => this.page.locator('button:has-text("Ask AI")');
  private aiInput = () => this.page.locator('textarea[placeholder*="Ask AI"], .ai-input');
  private aiSubmitBtn = () => this.page.locator('.ai-submit, button:has-text("Send")');
  private aiResponse = () => this.page.locator('.ai-response, .ai-message-bubble');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Create a new lesson
   * @param lessonName Lesson name
   */
  async createLesson(lessonName: string) {
    await this.createLessonBtn().click();
    await this.addToCourseBtn().click();
    await this.openRenameDialogBtn().click();
    await this.lessonNameInput().fill(lessonName);
    await this.saveLessonBtn().click();
    await this.saveEditorBtn().click();
    await this.closeEditorBtn().click();
  }

  /**
   * Verify the lesson was successfully created
   */
  async verifyLessonCreated(lessonName: string) {
    await expect(this.lessonItem(lessonName).first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Assign lesson to student
   * @param lessonName Lesson name to assign
   */
  async assignLessonToStudent(lessonName: string) {
    await this.instructorTreeItem(lessonName).click();
    await this.assignModuleItemBtn().click();
    await this.assignPopoverSubmitBtn().click();
  }

  /**
   * Verify the lesson was successfully assigned
   */
  async verifyLessonAssigned() {
    await expect(this.unassignModuleItemBtn().first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Highlight a section of text in the lesson
   * @param text The text to highlight
   */
  async highlightContent(text: string) {
    // Simulates selecting text in an automated test environment:
    // Click the lesson content area, select text, and click the highlight button
    await this.lessonContentText().click();
    await this.page.evaluate((targetText) => {
      // Simulate client-side text selection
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
   * Verify that the text was successfully highlighted
   */
  async verifyContentHighlighted(text: string) {
    await expect(this.highlightedTextSpan(text).first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Ask the AI assistant a question
   * @param question The question to ask
   */
  async askAI(question: string) {
    await this.aiSidepanelBtn().click();
    await this.aiInput().fill(question);
    await this.aiSubmitBtn().click();
  }

  /**
   * Verify the AI responded successfully
   */
  async verifyAIResponse() {
    await expect(this.aiResponse().first()).toBeVisible({ timeout: 15000 });
  }
}
