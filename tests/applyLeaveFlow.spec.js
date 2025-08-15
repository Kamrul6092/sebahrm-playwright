const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ApplyLeavePage } = require('../pages/ApplyLeavePage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Apply Leave and Logout Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const applyLeavePage = new ApplyLeavePage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await loginPage.login('Admin', 'admin123');

  await applyLeavePage.applyLeave({
    typeName: 'CAN - Vacation',
    fromDays: 1,
    durationDays: 1,
    comment: 'Applying leave for tomorrow'
  });

  await dashboardPage.logout();
  await expect(page).toHaveURL(/login/);
});
