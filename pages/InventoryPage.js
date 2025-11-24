class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryList = this.page.locator('.inventory_item');
    this.backpackBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.bikeLightBtn = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    this.cartButton = page.locator('.shopping_cart_link');
  }

  async isLoaded() {
    await this.title.waitFor();
    return await this.title.isVisible();
  }

  async addBackpack(){
    await this.backpackBtn.click();
    await this.bikeLightBtn.click();
  }
  async cart(){
    await this.cartButton.click();
  }
 
  
}

module.exports = InventoryPage;
