import {test} from "@playwright/test"
import data from "../../playwright-project/Test Data/Singlesetdata.json"

test("solution duplicate", async({page})=>{

    for(let key in data)
    {
        console.log(key)
        for(let d of data[key])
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
    }
})