const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    timeout: 30_000,
    expect: {
    timeout: 5000,
  },
  use: {
    baseURL: 'https://www.saucedemo.com/',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    browserName: 'chromium',
    headless : false
    //trace: 'on'
  }
});
