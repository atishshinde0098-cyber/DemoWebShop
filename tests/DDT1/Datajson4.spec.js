import {test} from "@playwright/test"
// import fs from "fs"

// let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
// let data = JSON.parse(datafile)
import data from "../../playwright-project/Test Data/Singlesetdata.json"

test("test4",async({page})=>{

    for(let d of data.valid)
    {
        await page.goto(d.url)
        await page.locator("input#username").fill(d.uname)
        await page.locator("input#password").fill(d.pass)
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
     for(let d of data.invalid)
    {
        await page.goto(d.url)
        await page.locator("input#username").fill(d.uname)
        await page.locator("input#password").fill(d.pass)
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