const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const loginData = require('../data/loginData');

let login;
let inventory;

test.beforeEach(async ({page}) => {
  login = new LoginPage(page);
  inventory = new InventoryPage(page);
  await login.goto();
});

   test('standard user should login successfully', async ({ page }) => {
    await login.login(loginData.validUsers.standard);
    await expect(inventory.title).toHaveText('Products');
  });
  test('locked out user should show login error', async ({ page }) => {
    await login.login(loginData.validUsers.locked);
    await expect(login.errorMsg).toBeVisible();
  });
  test('wrong password should show error', async ({ page }) => {
    await login.login(loginData.invalidUsers.wrongPassword);
    await expect(login.errorMsg).toBeVisible();
  });





// test.describe('Login Tests', () => {

//   test('standard user should login successfully', async ({ page }) => {
//     const login = new LoginPage(page);
//     const inventory = new InventoryPage(page);

//     await login.goto();
//     await login.login(loginData.validUsers.standard);

//     await expect(inventory.title).toHaveText('Products');
//   });

//   test('locked out user should show login error', async ({ page }) => {
//     const login = new LoginPage(page);

//     await login.goto();
//     await login.login(loginData.validUsers.locked);

//     await expect(login.errorMsg).toBeVisible();
//   });

//   test('wrong password should show error', async ({ page }) => {
//     const login = new LoginPage(page);

//     await login.goto();
//     await login.login(loginData.invalidUsers.wrongPassword);

//     await expect(login.errorMsg).toBeVisible();
//   });

// });
