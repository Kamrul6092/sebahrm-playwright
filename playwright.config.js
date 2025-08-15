// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  reporter: [['html', { open: 'never' }]], 
  use: {
    viewport: { width: 1536, height: 864 },
    headless: false, 
    browserName: 'chromium', 
    screenshot: 'only-on-failure', 
    video: 'retain-on-failure' 
  }
});
