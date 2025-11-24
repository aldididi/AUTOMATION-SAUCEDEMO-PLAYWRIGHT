class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.errorMsg = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(user) {
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.loginBtn.click();
  }
}

module.exports = LoginPage;
