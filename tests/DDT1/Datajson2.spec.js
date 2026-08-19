import {test} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
let data = JSON.parse(datafile)

test("json", async({page})=>{

    await page.goto(data.url)
    await page.locator("input#username").fill(data.uname)
    await page.locator("input#password").fill(data.Password)
    await page.getByRole("button", {name : "Submit"}).click()
   let title = await page.title()
   console.log(title)
})