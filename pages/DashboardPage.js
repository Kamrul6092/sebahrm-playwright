class DashboardPage {
  constructor(page) {
    this.page = page;
    this.userDropdown = page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']");
    this.logoutLink = page.locator("//a[normalize-space()='Logout']");
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }
}

module.exports = { DashboardPage };
