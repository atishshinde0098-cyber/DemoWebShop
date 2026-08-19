import { test, expect } from '@playwright/test';

import HomePage from "../../page/HomePage.js"
import LoginPage from '../../page/LoginPage.page.js';
import ProductPage from "../../page/ProductPage.page.js"
import CartPage from "../../page/CartPage.js"
import usersData from '../../playwright-project/DemoWebShopData/usersData.json';
import Logout from "../../page/LogoutPage.page.js"
import LogoutPage from '../../page/LogoutPage.page.js';

test('Add Product To Cart', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const logout = new LogoutPage(page)

  const user = usersData[0].user1;

  await home.goto();
  await home.openLogin();

  await login.login(user.Email, user.Password);

  await home.openApparel();
  await product.addBlueJeansToCart();

  await expect(product.successBar).toContainText('The product has been added to your shopping cart');

  await cart.openCart();

  await cart.clickOnCheckBox();

  await cart.clickCheckout()

  await logout.clickOnLogout()

});