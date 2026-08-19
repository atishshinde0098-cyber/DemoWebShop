import { test, expect } from '../../fixtures/fixtures/testFixture.js';
import userD from "../../playwright-project/test-Data/userD.json"

test('valid login', async ({ homePage, loginPage ,productPage, cartPage }) => 
{

    await homePage.openHomePage(userD.url)
    await homePage.clickLogin()

    await loginPage.login(userD.user1.Email, userD.user1.Password)
    await productPage.clickOnProduct()
    await cartPage.openCart()
    await cartPage.clickOnCheckBox()
    await cartPage.clickOnCheckOut()

});


// await loginPage.login();

 // await expect(homePage.page).toHaveURL(/.*demowebshop/);