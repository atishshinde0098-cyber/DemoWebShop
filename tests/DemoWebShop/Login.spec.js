import {expect, test} from "@playwright/test"

import HomePage from "../../page/HomePage"
import usersData from "../../playwright-project/test-Data/usersData.json"
import LoginPage from "../../page/LoginPage"

test("valid login with register user", async({page})=>
{
    const home = new HomePage(page)
    const login = new LoginPage(page)

    const user = usersData[0].url
    const user1 = usersData[0].user1
    await home.openHomePage(user)
    await home.clickOnLogin()

    await login.clickOnLogin(user1.Email, user1.Password)

    // verify login is successful
    await expect(login.page.locator(".account").first()).toHaveText(user1.Email)
    
    console.log("Sucessfull login ")

})
// Login test branch practice