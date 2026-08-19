import {test} from "@playwright/test"
import path from "path"
test("multifile",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log(__dirname) // get folder path 
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/pdf.xlsx"))
    await page.locator("#singleFileInput").setInputFiles("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/resume.txt")
    await page.getByRole("button",{name:"Upload Single File"}).click()
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/resume.txt","C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Upload file/pdf.xlsx"])
    await page.getByRole("button",{name:"Upload Multiple Files"}).click()

})