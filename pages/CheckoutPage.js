const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.zip = page.locator('#postal-code');
    this.continueBtn = page.locator('#continue');
    this.overviewTitle = page.locator('.title');
    this.finishBtn = page.locator('#finish');
    this.headerThanks = page.locator('h2:visible');
  }

    async isLoaded() {
      //  await this.title.waitFor();
        await expect(this.title).toBeVisible();
    }

    async fillData(firstName, lastName, zip) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.zip.fill(zip);

        await this.continueBtn.click();
    }

    async overview(){
        await expect(this.overviewTitle).toBeVisible();
    }

    async finishButton(){
        await this.finishBtn.click();
        await expect(this.headerThanks).toBeVisible();
    }

}

//module.exports = CheckoutPage;
module.exports = CheckoutPage;