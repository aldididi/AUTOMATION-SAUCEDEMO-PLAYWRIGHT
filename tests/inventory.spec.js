const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const loginData = require('../data/loginData');

test.describe('Login Tests', () => {

test('add product to cart', async({page}) => {
    const inventory = new  InventoryPage(page);
    const login =  new LoginPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const firstName = 'ronaldo';
    const lastName = 'nazario';
    const zip = '12000';
   
    
    await login.goto();
    await login.login(loginData.validUsers.standard);
    await expect(inventory.title).toHaveText('Products');
    await inventory.addBackpack();
    await inventory.cart();

    await cart.isLoaded();
    expect(await cart.itemCount()).toBe(2);

    await cart.verifyPorductName();
    await cart.checkOut();

    await checkout.isLoaded();
    await checkout.fillData(firstName,lastName,zip);
    await checkout.overview();
    await checkout.finishButton();
   // await page.pause();

  });
});


