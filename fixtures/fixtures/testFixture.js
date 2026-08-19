// custom fixture = to create and manage POM objects to the test files.
// custom fixture use into  hooks() ,test()

import { test as base , expect } from "@playwright/test"

import LoginPage from "../../page/LoginPage"
import HomePage from "../../DemoWebShop/DemoWebShop/pages/HomePage"
import ProductPage from "../../page/ProductPage.js"
import CartPage from "../../page/CartPage.js"

  export const test = base.extend({

    homePage: async ({ page }, use) => {

        await use(new HomePage(page))
    },
    
    loginPage: async ({ page }, use) => {

        await use(new LoginPage(page))
    },

    productPage: async ({ page }, use) =>
    {
        await use(new ProductPage(page))
    },
    
    cartPage : async ({ page }, use) =>
    {
        await use(new CartPage(page))
    }


})

export { expect } from "@playwright/test"