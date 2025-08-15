// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  reporter: [['html', { open: 'never' }]], // HTML রিপোর্টার সেট করা হয়েছে
  use: {
    viewport: { width: 1536, height: 864 },
    headless: false, // headed মোড ডিফল্ট
    browserName: 'chromium', // chromium ডিফল্ট
    screenshot: 'only-on-failure', // শুধু ফেইল হলে স্ক্রিনশট
    video: 'retain-on-failure' // শুধু ফেইল হলে ভিডিও রাখবে
  }
});
