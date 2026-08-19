import {test} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
let data = JSON.parse(datafile)


test.describe("test", ()=>{

    let url = data.url
    let un = data.uname
    let pass = data.pass
    test("test",async({page})=>{
         await page.goto(url)
            await page.locator("input#username").fill(un)
            await page.locator("input#password").fill(pass)
            await page.getByRole("button", {name : "Submit"}).click()
            await page.waitForTimeout(3000)
            let title = await page.title()
            console.log(title)
            if(title == "Logged In Successfully | Practice Test Automation")
            {
               console.log("valid...")
            }
            else{
                console.log("invalid...")
            }
    }),
    test("test1",async({page})=>{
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
    })
})