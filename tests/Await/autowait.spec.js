import {test} from "@playwright/test"

test("element wait",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder("Username",{exact:true}).fill("Admin")
    await page.getByPlaceholder("Password",{exact:true}).fill("admin123")
    await page.getByRole("button",{name:" Login "}).click()

})