import {test} from "@playwright/test"

test("upload",async({page})=>
{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").setInputFiles("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/resume.txt")
    await page.getByRole("button",{name:"Upload Single File"}).click()
    await page.waitForTimeout(4000)
    
})