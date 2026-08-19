import {test} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
let data = JSON.parse(datafile)

test("multi", async({page})=>{
    for(let d of data)
    {
        console.log(d.greet)
    }
})