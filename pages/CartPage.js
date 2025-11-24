//const { expect } = require("chai");
const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkOutBtn = page.locator('#checkout');
  }

  async isLoaded() {
    await this.title.waitFor();
  }

  async itemCount() {
    return this.cartItems.count();
  }
  async verifyPorductName(){
    await expect(this.page.locator(':text("Sauce Labs Backpack")')).toBeVisible();
  }
  async checkOut(){
    await this.checkOutBtn.click();
  }
}

module.exports = CartPage;
