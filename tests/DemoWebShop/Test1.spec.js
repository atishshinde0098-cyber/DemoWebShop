import {expect, test} from "@playwright/test"

import HomePage from "../../page/HomePage"
import usersData from "../../playwright-project/test-Data/usersData.json"
import LoginPage from "../../page/LoginPage"
import ProductPage from "../../page/ProductPage"
import CartPage from "../../page/CartPage"

test("valid login with register user", async({page})=>
{
    const home = new HomePage(page)
    const login = new LoginPage(page)
    const product = new ProductPage(page)
    const cart = new CartPage(page)

    
    const user = usersData[0].url
    const user1 = usersData[0].user1
    await home.openHomePage(user)
    await home.clickOnLogin()

    await login.clickOnLogin(user1.Email, user1.Password)

    // verify login is successful
    await expect(login.page.locator(".account").first()).toHaveText(user1.Email)
    
    console.log("Login Successful... ")

    await home.openApparel()
    await product.clickOnProduct()
    await cart.openCart()
    await cart.clickOnCheckBox()
    await cart.clickOnCheckout()

})