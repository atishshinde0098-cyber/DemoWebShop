import {test, expect} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
let data = JSON.parse(datafile)

test("multidata", async({page})=>{

    for(let testdata of data)
    {
        let url = testdata.url
        let un = testdata.uname
        let pass = testdata.Password
        await page.goto(url)
        await page.locator("input#username").fill(un)
       await page.locator("input#password").fill(pass)
        await page.getByRole("button", {name : "Submit"}).click()
        let title = await page.title()
        console.log(title)
        if(title == "Logged In Successfully | Practice Test Automation")
        {
            console.log("valid...")
        }
        else{
            console.log("invalid...")
        }
    }
})