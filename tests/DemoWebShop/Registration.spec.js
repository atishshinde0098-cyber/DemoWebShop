import { test, expect } from '@playwright/test';
import HomePage from "../../PomDemowebshop/HomePage.page.js"
import RegisterPage from '../../PomDemowebshop/RegistrationPage.page.js';
import LogoutPage from '../../PomDemowebshop/LogoutPage.page.js';
import usersData from "../../playwright-project/DemoWebShopData/usersData.json"

test('End-to-End Registration to add to cart Flow', async ({ page }) => 
{
  console.log("End-to-End Registration to add to cart flow")
  const home = new HomePage(page);
  const register = new RegisterPage(page);
  const logout = new LogoutPage(page);

  // Read JSON data
  const user1 = usersData[0].user1;

  // Home
  await home.goto();

  // Registration
  await home.openRegister();
  await register.registerUser(user1.fname, user1.lname, user1.email, user1.password);

  await expect(register.successMessage).toContainText('Your registration completed');

  await logout.logout()

});