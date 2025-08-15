class ApplyLeavePage {
  constructor(page) {
    this.page = page;
    this.leaveMenu = page.locator('span:has-text("Leave")');
    this.applyOption = page.locator('a:has-text("Apply")');
    this.leaveTypeDropdown = page.locator('label:has-text("Leave Type")').locator('xpath=..//following-sibling::div');
    this.fromDateInput = page.locator('input[placeholder="From"]');
    this.toDateInput = page.locator('input[placeholder="To"]');
    this.commentBox = page.locator('textarea');
    this.applyButton = page.locator('button:has-text("Apply")');
  }

  async applyLeave({ typeName, fromDays, durationDays, comment }) {
    await this.leaveMenu.click();
    await this.applyOption.click();

    // Leave type
    await this.leaveTypeDropdown.click();
    await this.page.locator(`div[role="option"] >> text=${typeName}`).click();

    // Dates
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() + fromDays);
    const toDate = new Date(fromDate);
    toDate.setDate(fromDate.getDate() + durationDays - 1);

    await this.fromDateInput.fill(fromDate.toISOString().split('T')[0]);
    await this.toDateInput.fill(toDate.toISOString().split('T')[0]);

    // Comment
    if (comment) {
      await this.commentBox.fill(comment);
    }

    await this.applyButton.click();
  }
}
module.exports = { ApplyLeavePage };
