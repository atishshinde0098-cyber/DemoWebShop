import {test} from "@playwright/test"

test("multifile",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/resume.txt","C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/pdf.xlsx"])
    await page.getByRole("button",{name:"Upload Multiple Files"}).click()
    await page.waitForTimeout(4000)
})